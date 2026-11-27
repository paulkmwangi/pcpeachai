import { useEffect, useLayoutEffect, useState } from "react";
import type { RefObject } from "react";
import { useMotionValue } from "framer-motion";

const desktopWidth = 1050;
const viewportClearance = 24;
const fallbackStickyTop = 88;
const scrollSettleTime = 180;

function stickyTop(stage: HTMLElement) {
  const top = Number.parseFloat(window.getComputedStyle(stage).top);
  return Number.isFinite(top) ? top : fallbackStickyTop;
}

export function useWorkflowScroll(
  trackRef: RefObject<HTMLDivElement | null>,
  stageRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  cardCount: number,
  selectCard: (index: number) => void,
) {
  const progress = useMotionValue(0);
  const [pinned, setPinned] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!enabled || !stage) {
      setPinned(false);
      return;
    }

    function measure() {
      const height = stage?.offsetHeight ?? 0;
      const available = window.innerHeight - (stage ? stickyTop(stage) : fallbackStickyTop) - viewportClearance;
      setPinned(window.innerWidth >= desktopWidth && height > 0 && height <= available);
    }

    measure();
    window.addEventListener("resize", measure);
    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(measure);
    observer?.observe(stage);
    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [enabled, stageRef]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!pinned || !track || !stage) {
      progress.set(0);
      setScrolling(false);
      return;
    }

    let frame: number | undefined;
    let settleTimer: number | undefined;

    function selectFromProgress(position: number) {
      const focusedPanel = document.activeElement?.closest('[role="tabpanel"]');
      if (focusedPanel && stage?.contains(focusedPanel)) return;

      selectCard(Math.min(cardCount - 1, Math.floor(position * cardCount)));
    }

    function readPosition() {
      if (!track || !stage) return 0;
      const travel = track.offsetHeight - stage.offsetHeight;
      if (travel <= 0) return 0;

      return Math.min(1, Math.max(0, (stickyTop(stage) - track.getBoundingClientRect().top) / travel));
    }

    const initialPosition = readPosition();
    progress.set(initialPosition);
    if (initialPosition > 0) selectFromProgress(initialPosition);

    function updatePosition() {
      frame = undefined;
      const position = readPosition();
      if (position === progress.get()) return;

      progress.set(position);
      selectFromProgress(position);
      setScrolling(true);
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => setScrolling(false), scrollSettleTime);
    }

    function onScroll() {
      if (frame === undefined) frame = window.requestAnimationFrame(updatePosition);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.clearTimeout(settleTimer);
    };
  }, [cardCount, pinned, progress, selectCard, stageRef, trackRef]);

  return { pinned, progress, scrolling };
}
