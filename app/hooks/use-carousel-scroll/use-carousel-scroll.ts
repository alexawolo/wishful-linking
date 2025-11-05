import { useCallback, useEffect, useRef, useState } from "react";

// pixel buffers for detecting scroll start and end
const SCROLL_START_BUFFER = 0;
const SCROLL_END_BUFFER = 5;

export const useCarouselScroll = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  // only update chevrons when scroll position changes
  const updateScrollButtons = useCallback(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
    setCanScroll({
      left: scrollLeft > SCROLL_START_BUFFER, // show left arrow if scrolled past start of container
      right: scrollLeft + clientWidth < scrollWidth - SCROLL_END_BUFFER, // show right arrow if not at end of container
    });
  }, []);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    // defense against possible null before component mounts
    if (!scrollContainer) return;
    updateScrollButtons();

    scrollContainer.addEventListener("scroll", updateScrollButtons);
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      scrollContainer.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const handleScroll = useCallback((amount: number) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }, []);

  return {
    scrollRef,
    canScroll,
    handleScroll,
  };
};
