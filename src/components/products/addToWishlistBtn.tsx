"use client";
import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { Heart } from "lucide-react";
import { Spinner } from "../ui/spinner";
import { toast } from "sonner";
import { redirect } from "next/navigation";
import { wishlistContext } from "@/providers/wishlist-provider";
import { addToWishlist } from "@/app/_actions/wishlist.action";

export default function AddWishlistButton({ prodId2 }: { prodId2: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { handleWishlist } = useContext(wishlistContext);
  async function addProductToWishlist(productId: string) {
    try {
      setIsLoading(true);
      const response = await addToWishlist(productId);
      console.log(response);
      if (response.status == "success") {
        toast.success(response.message);
      }
      handleWishlist();
    } catch (error: any) {
      console.log(error);
      toast.error(error.message);
      redirect("/login");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <>
      <Button
        disabled={isLoading}
        onClick={() => {
          addProductToWishlist(prodId2);
        }}
        className="grow"
      >
        {isLoading ? (
          <Spinner />
        ) : (
          <>
            
            <Heart className=" size-6" />
          </>
        )}
      </Button>
    </>
  );
}
