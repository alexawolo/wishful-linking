import { Toast, toast } from "react-hot-toast";
import { SecondaryButton } from "./ui/secondary-button";
import { useRouter } from "next/navigation";

interface ToastContentProps {
  toastInstance: Toast;
  productName: string;
}

export const ToastContent = ({
  toastInstance,
  productName,
}: ToastContentProps) => {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm uppercase text-white">
        {productName} added to wishlist✨
      </p>
      <div className="flex gap-2">
        <SecondaryButton
          onClick={() => {
            toast.dismiss(toastInstance.id);
          }}
        >
          Continue Browsing
        </SecondaryButton>
        <SecondaryButton
          onClick={() => {
            toast.dismiss(toastInstance.id);
            router.push("/wishlist/new");
          }}
        >
          View Wishlist
        </SecondaryButton>
      </div>
    </div>
  );
};
