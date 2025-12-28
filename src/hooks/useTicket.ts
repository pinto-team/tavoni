import { useState, useEffect } from "react";
import { TicketResource } from "@/types/ticket.types";
import { getActiveTicket } from "@/services/ticket.service";

export const useTicket = () => {
  const [ticket, setTicket] = useState<TicketResource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTicket = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getActiveTicket();
      setTicket(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "خطا در دریافت تیکت");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, []);

  return { ticket, loading, error, refetch: fetchTicket };
};
