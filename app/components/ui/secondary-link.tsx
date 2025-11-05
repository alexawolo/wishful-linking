import Link from "next/link";

interface SecondaryLinkProps
  extends React.ComponentPropsWithoutRef<typeof Link> {
  children: React.ReactNode;
}
export const SecondaryLink = ({ children, ...props }: SecondaryLinkProps) => {
  return (
    <Link
      className="bg-[#ebebe7] text-black px-4 py-3 flex gap-2 items-center uppercase text-xs font-semibold hover:cursor-pointer max-w-fit"
      {...props}
    >
      {children}
    </Link>
  );
};
