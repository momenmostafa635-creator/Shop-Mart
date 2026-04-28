"use client";
import Link from "next/link";
import React, { useContext } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Heart, ShoppingCart, User } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { Badge } from "../ui/badge";
import { cartContext } from "@/providers/cart-provider";
import { wishlistContext } from "@/providers/wishlist-provider";

import { Spinner } from "../ui/spinner";

export default function Navbar() {
  const { data: session, status } = useSession();
  const { noOfCartItems, isLoading } = useContext(cartContext);
  const { noOfWishlistItems } = useContext(wishlistContext);
  console.log(status);
  function logOutUser() {
    signOut({ callbackUrl: "/login" });
  }

  return (
    <nav className="bg-[#F5F5F5]/90 p-5  fixed top-0 left-0 z-50 w-full border-b ">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="nav-logo flex items-center gap-1">
          <Avatar className=" rounded-lg ">
            <AvatarFallback className="font-bold rounded-lg bg-black text-white">
              S
            </AvatarFallback>
          </Avatar>
          <Link className=" font-bold text-2xl" href="/">
            ShopMart
          </Link>
        </div>
        <div className="nav-links">
          <NavigationMenu className=" gap-3">
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/products"
                  className=" hover:bg-black hover:text-white"
                >
                  Products
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/brands"
                  className=" hover:bg-black hover:text-white"
                >
                  Brands
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  href="/categories"
                  className=" hover:bg-black hover:text-white"
                >
                  Categories
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenu>
        </div>
        <div className="nav-actions flex gap-2 items-center">
          <p>Welcome, {session?.user?.name}</p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <User className=" size-6" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-32">
              <DropdownMenuGroup>
                {session ? (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/profile">Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/allorders">Your Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        onClick={logOutUser}
                        variant="destructive"
                      >
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/login">Login</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/register">Register</Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Link href="/cart" className=" relative">
            <Badge className="h-5 min-w-5 absolute bottom-full start-full -translate-x-1/2 translate-y-1/2  rounded-full px-1 font-medium">
              {isLoading ? <Spinner /> : noOfCartItems}
            </Badge>
            <ShoppingCart className=" size-6" />
          </Link>
          <Link href="/wishlist" className=" relative">
            <Badge className="h-5 min-w-5 absolute bottom-full start-full -translate-x-1/2 translate-y-1/2  rounded-full px-1 font-medium">
              {isLoading ? <Spinner /> : noOfWishlistItems}
            </Badge>
            <Heart className=" size-6" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
