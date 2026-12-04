import { useEffect, useRef, useState } from "react";

/*
  Full class names are written out so Tailwind can find them.
  `at` is the screen width from which the arrow points right instead of down;
  it should match the breakpoint where the surrounding layout becomes a row.
*/
const breakpoints = {
  md: {
    hidden: "md:translate-y-0 md:-translate-x-3",
    down: "md:hidden",
    right: "hidden md:inline",
  },
  xl: {
    hidden: "xl:translate-y-0 xl:-translate-x-3",
    down: "xl:hidden",
    right: "hidden xl:inline",
  },
};

interface FlowArrowProps {
  at?: keyof typeof breakpoints;
}

/**
 * An arrow that fades in the first time it scrolls into view.
 * It points down on small screens and right from the `at` breakpoint up.
 */
function FlowArrow({ at = "md" }: FlowArrowProps) {
  const classes = breakpoints[at];
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.8 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const hidden = `-translate-y-2 opacity-0 ${classes.hidden} motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100`;
  const shown = "translate-x-0 translate-y-0 opacity-100";

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-full border border-line bg-page text-link transition-all duration-700 motion-reduce:transition-none ${
        isVisible ? shown : hidden
      }`}
    >
      <span className={classes.down}>↓</span>
      <span className={classes.right}>→</span>
    </span>
  );
}

export default FlowArrow;
