"use client";

import { getLoggedUserWishlist } from "@/app/_actions/wishlist.action";
import { WishlistI } from "@/interface/wishlist";
import React, { createContext, useEffect, useState } from "react";

interface WishlistContextI {
  noOfWishlistItems: number;
  handleWishlist: () => void;
  isLoading:boolean
}

export const wishlistContext = createContext<WishlistContextI>({
  noOfWishlistItems: 0,
  handleWishlist: () => {},
  isLoading:false
});

export default function WishlistContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [noOfWishlistItems, setNoOfWishlistItems] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  async function handleWishlist() {
    try {
      setIsLoading(true);
      const data: WishlistI = await getLoggedUserWishlist();
      setNoOfWishlistItems(data.count);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    console.log(noOfWishlistItems);
    
}, [noOfWishlistItems]);
  useEffect(() => {
    handleWishlist();
  }, []);
  return (
    <wishlistContext.Provider value={{ noOfWishlistItems, handleWishlist,isLoading }}>
      {children}
    </wishlistContext.Provider>
  );
}
