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
        "rounded-full border-2 border-black bg-white px-4 py-2 font-bold text-black shadow-[3px_3px_0_black] dark:border-neutral-700 dark:bg-neutral-800 dark:text-white",
        className
      )}
    >
      {text}
    </span>
  );
}