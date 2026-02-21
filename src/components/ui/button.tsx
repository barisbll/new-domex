import { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 text-sm tracking-wide cursor-pointer";
  const variants = {
    primary:
      "bg-accent text-white hover:bg-accent-light hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]",
    secondary:
      "border border-primary text-primary hover:bg-primary hover:text-white",
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
