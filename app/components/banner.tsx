import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";

export const Banner = () => {
  return (
    <div className="flex items-center md:px-8 px-4 bg-black">
      <div className="flex items-center">
        <ChevronLeftIcon className="text-[#949491]" />
        <ChevronRightIcon className="text-[#949491]" />
      </div>
      <p className="text-xs text-center w-full text-[#d3d3d3] tracking-wide py-1">
        Made by
        <span className="underline ml-1 underline-offset-2">
          Alexa Woloszuk
        </span>
      </p>
    </div>
  );
};
