import { twMerge } from "tailwind-merge";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
}

export default function Button({
  children,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        "rounded-xl border-4 border-black bg-yellow-300 px-8 py-4 font-bold text-black shadow-[6px_6px_0_black] transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_8px_0_black] active:translate-x-1 active:translate-y-1 active:shadow-none",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}