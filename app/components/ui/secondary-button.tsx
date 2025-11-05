import { cn } from "../../lib/utils";

interface SecondaryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const SecondaryButton = ({
  children,
  className,
  ...props
}: SecondaryButtonProps) => {
  return (
    <button
      className={cn(
        "bg-[#ebebe7] text-black px-4 py-3 flex gap-2 items-center uppercase text-xs font-semibold hover:cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
