import { renderHook, act, render, screen } from "@testing-library/react";
import { useCarouselScroll } from "./use-carousel-scroll";
import React from "react";

// helper component for testing
function TestCarousel({
  scrollLeft = 0,
  scrollWidth = 1000,
  clientWidth = 300,
  onMount,
}: {
  scrollLeft?: number;
  scrollWidth?: number;
  clientWidth?: number;
  onMount?: (ref: HTMLDivElement) => void;
}) {
  const { scrollRef, canScroll, handleScroll } = useCarouselScroll();

  React.useLayoutEffect(() => {
    if (scrollRef.current) {
      Object.defineProperties(scrollRef.current, {
        scrollLeft: { value: scrollLeft, writable: true, configurable: true },
        scrollWidth: { value: scrollWidth, writable: true, configurable: true },
        clientWidth: { value: clientWidth, writable: true, configurable: true },
        scrollBy: { value: jest.fn(), writable: true },
      });

      window.dispatchEvent(new Event("resize"));

      if (onMount) onMount(scrollRef.current);
    }
  }, [scrollRef, scrollLeft, scrollWidth, clientWidth, onMount]);

  return (
    <div>
      <div ref={scrollRef} data-testid="scroll-container" />
      <div data-testid="can-scroll-left">{String(canScroll.left)}</div>
      <div data-testid="can-scroll-right">{String(canScroll.right)}</div>
      <button onClick={() => handleScroll(200)} data-testid="scroll-right" />
      <button onClick={() => handleScroll(-200)} data-testid="scroll-left" />
    </div>
  );
}

describe("useCarouselScroll", () => {
  it("should initialize correctly", () => {
    const { result } = renderHook(() => useCarouselScroll());

    expect(result.current.canScroll).toEqual({ left: false, right: false });
    expect(result.current.scrollRef.current).toBeNull();
    expect(result.current.handleScroll).toBeInstanceOf(Function);
  });

  describe("Scroll Detection", () => {
    it.each([
      {
        left: 0,
        scrollWidth: 1000,
        clientWidth: 300,
        expected: { left: false, right: true },
        desc: "scrollable right",
      },
      {
        left: 100,
        scrollWidth: 1000,
        clientWidth: 300,
        expected: { left: true, right: true },
        desc: "scrolled past start",
      },
      {
        left: 700,
        scrollWidth: 1000,
        clientWidth: 300,
        expected: { left: true, right: false },
        desc: "near end",
      },
      {
        left: 0,
        scrollWidth: 300,
        clientWidth: 300,
        expected: { left: false, right: false },
        desc: "fits without scrolling",
      },
    ])(
      "should detect $desc correctly",
      ({ left, scrollWidth, clientWidth, expected }) => {
        render(
          <TestCarousel
            scrollLeft={left}
            scrollWidth={scrollWidth}
            clientWidth={clientWidth}
          />
        );
        expect(screen.getByTestId("can-scroll-left").textContent).toBe(
          String(expected.left)
        );
        expect(screen.getByTestId("can-scroll-right").textContent).toBe(
          String(expected.right)
        );
      }
    );

    it("should hide right arrow within SCROLL_END_BUFFER", () => {
      render(
        <TestCarousel scrollLeft={697} scrollWidth={1000} clientWidth={300} />
      );
      expect(screen.getByTestId("can-scroll-right").textContent).toBe("false");
    });

    it("should show right arrow just outside SCROLL_END_BUFFER", () => {
      render(
        <TestCarousel scrollLeft={694} scrollWidth={1000} clientWidth={300} />
      );
      expect(screen.getByTestId("can-scroll-right").textContent).toBe("true");
    });
  });

  describe("Event Listeners", () => {
    it("updates canScroll on scroll", () => {
      let ref: HTMLDivElement | null = null;
      render(<TestCarousel onMount={(r) => (ref = r)} scrollLeft={0} />);
      act(() => {
        Object.defineProperty(ref!, "scrollLeft", {
          value: 50,
          writable: true,
          configurable: true,
        });
        ref!.dispatchEvent(new Event("scroll"));
      });
      expect(screen.getByTestId("can-scroll-left").textContent).toBe("true");
    });

    it("updates canScroll on resize", () => {
      let ref: HTMLDivElement | null = null;
      render(<TestCarousel onMount={(r) => (ref = r)} scrollLeft={0} />);
      act(() => {
        Object.defineProperty(ref!, "clientWidth", {
          value: 1000,
          writable: true,
          configurable: true,
        });
        window.dispatchEvent(new Event("resize"));
      });
      expect(screen.getByTestId("can-scroll-right").textContent).toBe("false");
    });
  });

  describe("handleScroll", () => {
    it("calls scrollBy correctly", () => {
      let mock: jest.Mock | null = null;
      render(
        <TestCarousel onMount={(r) => (r.scrollBy = (mock = jest.fn())!)} />
      );
      act(() => screen.getByTestId("scroll-right").click());
      expect(mock).toHaveBeenCalledWith({ left: 200, behavior: "smooth" });
    });

    it("calls scrollBy with negative for left scroll", () => {
      let mock: jest.Mock | null = null;
      render(
        <TestCarousel
          scrollLeft={100}
          onMount={(r) => (r.scrollBy = (mock = jest.fn())!)}
        />
      );
      act(() => screen.getByTestId("scroll-left").click());
      expect(mock).toHaveBeenCalledWith({ left: -200, behavior: "smooth" });
    });

    it("does not throw if scrollRef is null", () => {
      const { result } = renderHook(() => useCarouselScroll());
      expect(() => act(() => result.current.handleScroll(200))).not.toThrow();
    });
  });
});
