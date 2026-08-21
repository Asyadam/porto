import { twMerge } from "tailwind-merge";
import { useRef, type MouseEvent, type ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Enable the interactive 3D mouse-tilt effect. Default: true. */
  tilt?: boolean;
  /** Static base rotation in degrees (replaces tailwind rotate-* classes). */
  baseRotate?: number;
}

export default function Card({
  children,
  className,
  tilt = true,
  baseRotate = 0,
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!tilt || reducedMotion.current || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height - 0.5) * -10).toFixed(2);
    const rotateY = ((x / rect.width - 0.5) * 10).toFixed(2);

    ref.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(${baseRotate}deg) translateY(-6px)`;
  }

  function handleMouseLeave() {
    if (!ref.current) return;
    ref.current.style.transform = `rotate(${baseRotate}deg)`;
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={twMerge(
        "rounded-3xl border-4 border-black bg-white p-6 shadow-[10px_10px_0_black] transition-[transform,box-shadow] duration-200 ease-out will-change-transform hover:shadow-[14px_14px_0_black] dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[10px_10px_0_rgba(0,0,0,0.8)]",
        className
      )}
      style={{ transform: `rotate(${baseRotate}deg)` }}
    >
      {children}
    </div>
  );
}
