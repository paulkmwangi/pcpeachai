import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "../../components/ui/usePrefersReducedMotion";
import "./hero-photo-deck.css";

type Photo = { src: string; alt: string; position: string };

type HeroPhotoDeckProps = {
  photos: readonly Photo[];
  activeIndex: number;
};

const cardPoses = [
  { x: "0%", y: "0%", rotate: 0, scale: 1, zIndex: 3 },
  { x: "2%", y: "10%", rotate: 20, scale: 0.8, zIndex: 2 },
  { x: "-5.5%", y: "8%", rotate: -20, scale: 0.82, zIndex: 1 },
] as const;

const shuffleTransition = {
  default: { type: "spring", stiffness: 135, damping: 19, mass: 0.86 },
  zIndex: { duration: 0, delay: 0.16 },
} as const;

export function HeroPhotoDeck({ photos, activeIndex }: HeroPhotoDeckProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="hero-photo-deck">
      {photos.map((photo, index) => {
        const depth = (index - activeIndex + photos.length) % photos.length;
        const isFront = depth === 0;
        const pose = cardPoses[depth] ?? cardPoses[2];

        return (
          <motion.figure
            key={photo.src}
            className="hero-photo-deck__card"
            data-deck-front={isFront}
            aria-hidden={!isFront || undefined}
            initial={false}
            animate={pose}
            transition={reducedMotion ? { duration: 0 } : shuffleTransition}
          >
            <img
              src={photo.src}
              alt={isFront ? photo.alt : ""}
              width={1280}
              height={854}
              style={{ objectPosition: photo.position }}
              fetchPriority={isFront ? "high" : "low"}
            />
          </motion.figure>
        );
      })}
    </div>
  );
}
