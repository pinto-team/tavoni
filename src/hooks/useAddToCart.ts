"use client";

import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useRouter } from "next/navigation";

export const useAddToCart = () => {
  const [loading, setLoading] = useState(false);
  const { addToCart: addToCartContext } = useCart();
  const router = useRouter();

  const addToCart = async (skuId: number, quantity: number = 1, productCode?: string) => {
    setLoading(true);
    try {
      await addToCartContext(skuId, quantity, productCode);
      router.push("/cart");
    } finally {
      setLoading(false);
    }
  };

  return { addToCart, loading };
};
