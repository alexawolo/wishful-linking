type Position = "left" | "right";

interface CarouselNavigationButton {
  position: Position;
  isVisible: boolean;
  onClickScrollByAmount: () => void;
  children: React.ReactNode;
}

export const CarouselNavigationButton = ({
  position,
  isVisible,
  onClickScrollByAmount,
  children,
}: CarouselNavigationButton) => {
  return (
    <button
      aria-label={`${position} scroll`}
      onClick={onClickScrollByAmount}
      className={`absolute ${position}-0 z-2 bg-black p-1
        ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"} 
        `}
    >
      {children}
    </button>
  );
};
