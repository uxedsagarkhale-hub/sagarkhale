"use client";

import { motion } from "framer-motion";

interface CTAButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "filled" | "outline";
  className?: string;
}

export default function CTAButton({
  label,
  href,
  onClick,
  variant = "filled",
  className = "",
}: CTAButtonProps) {
  const baseClasses =
    "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-colors";

  const variantClasses =
    variant === "filled"
      ? "bg-accent text-white hover:bg-accent-hover"
      : "border border-border text-white hover:border-accent";

  const content = (
    <>
      <span>{label}</span>
      <motion.svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform"
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <path
          d="M3.33337 8H12.6667"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.66663 4L12.6666 8L8.66663 12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={`${baseClasses} ${variantClasses} ${className}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        data-cursor-hover
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      data-cursor-hover
    >
      {content}
    </motion.button>
  );
}
