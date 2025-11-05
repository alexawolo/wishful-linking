"use client";

import { CheckIcon, Link2Icon, ReloadIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { SecondaryButton } from "./ui/secondary-button";
import toast from "react-hot-toast";
import { TOAST_CONFIG } from "./configurations";

export const ShareButton = () => {
  const [isCopied, setIsCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleCopyLink = async () => {
    setIsLoading(true);
    try {
      await navigator.clipboard.writeText(window.location.href);

      // this timeout is to simulate loading for copying the link for visual feedback
      setTimeout(() => {
        setIsLoading(false);
        setIsCopied(true);

        // this timeout is to add a copied confirmation icon for visual feedback
        setTimeout(() => {
          setIsCopied(false);
        }, 1500);
      }, 500);
    } catch (error) {
      console.error("Failed to copy:", error);
      setIsLoading(false);
      toast("Failed to copy link", TOAST_CONFIG);
    }
  };

  return (
    <SecondaryButton onClick={handleCopyLink}>
      Copy Link
      {isLoading ? (
        <ReloadIcon className="w-4 h-4 animate-spin" />
      ) : isCopied ? (
        <CheckIcon className="w-4 h-4 text-green-500" />
      ) : (
        <Link2Icon className="w-4 h-4" />
      )}
    </SecondaryButton>
  );
};
