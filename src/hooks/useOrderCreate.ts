"use client";

import { useState } from "react";
import { orderService } from "@/services/order.service";
import { OrderCreateRequest, OrderCreateResponse } from "@/types/order.types";

export const useOrderCreate = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftOrder, setDraftOrder] = useState<OrderCreateResponse | null>(null);
  const [expiresAt, setExpiresAt] = useState<Date | null>(null);

  const createOrder = async (data: OrderCreateRequest): Promise<OrderCreateResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const order = await orderService.createOrder(data);
      setDraftOrder(order);
      
      const expiration = new Date();
      expiration.setMinutes(expiration.getMinutes() + 15);
      setExpiresAt(expiration);
      
      return order;
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create order");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createOrder, loading, error, draftOrder, expiresAt };
};
