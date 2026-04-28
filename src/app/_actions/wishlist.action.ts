"use server";

import { getUserToken } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function addToWishlist(productId: string) {
  const token = await getUserToken();
  if (!token) {
    throw new Error("you must be Logged in to do this action");
  }
  const response = await fetch(`${API_URL}/wishlist`, {
    method: "POST",
    body: JSON.stringify({ productId: productId }),
    headers: {
      token: token,
      "Content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
export async function getLoggedUserWishlist() {
  const token = await getUserToken();
  if (!token) {
    throw new Error("you are not authorized to do this action");
  }
  const response = await fetch(`${API_URL}/wishlist`, {
    headers: {
      token: token,
      "Content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
export async function deleteWishlistProduct(productId: string) {
  const token = await getUserToken();
  if (!token) {
    throw new Error("you are not authorized to do this action");
  }
  const response = await fetch(`${API_URL}/wishlist/${productId}`, {
    method: "DELETE",
    headers: {
      token: token,
      "Content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}

