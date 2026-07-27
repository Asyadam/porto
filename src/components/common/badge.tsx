import { twMerge } from "tailwind-merge";

interface BadgeProps {
  text: string;
  className?: string;
}

export default function Badge({
  text,
  className,
}: BadgeProps) {
  return (
    <span
      className={twMerge(
        "rounded-full border-2 border-black bg-white px-4 py-2 font-bold shadow-[3px_3px_0_black]",
        className
      )}
    >
      {text}
    </span>
  );
}