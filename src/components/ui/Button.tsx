import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  to?: string;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  withArrow?: boolean;
};

const styles = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-orange",
  secondary: "bg-white text-slate-900 border border-slate-200 hover:border-brand-300 hover:text-brand-600",
  dark: "bg-slate-950 text-white hover:bg-slate-800",
  ghost: "text-slate-700 hover:bg-slate-100",
};

export function Button({ children, to, variant = "primary", withArrow = false, className = "", ...props }: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-200 ${styles[variant]} ${className}`;
  const content = <>{children}{withArrow && <ArrowUpRight size={16} />}</>;
  if (to) return <Link className={classes} to={to}>{content}</Link>;
  return <button className={classes} {...props}>{content}</button>;
}
