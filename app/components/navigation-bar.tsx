"use client";

import Link from "next/link";
import Image from "next/image";
import { HeartFilledIcon, HeartIcon } from "@radix-ui/react-icons";
import { usePathname } from "next/navigation";
import { cn } from "@/app/lib/utils";

export const NavigationBar = () => {
  const pathname = usePathname();

  return (
    <div className="w-full h-full flex items-center justify-between gap-4 mb-5">
      <div className="flex items-center justify-center gap-8">
        <Link href="/">
          <Image
            src="/mejuri-logo.svg"
            alt="Mejuri Logo"
            width={100}
            height={100}
          />
        </Link>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className={cn(
              "text-xs uppercase underline-offset-3",
              pathname === "/" && "underline"
            )}
          >
            All Jewelry
          </Link>
          <Link
            href="/wishlist/new"
            className={cn(
              "text-xs uppercase underline-offset-3 hidden md:block",
              pathname.includes("/wishlist") && "underline"
            )}
          >
            Wishlist
          </Link>
        </div>
      </div>

      {pathname.includes("/wishlist") ? (
        <Link href="/wishlist/new">
          <HeartFilledIcon className="w-6 h-6" />
        </Link>
      ) : (
        <Link href="/wishlist/new">
          <HeartIcon className="w-6 h-6" />
        </Link>
      )}
    </div>
  );
};
