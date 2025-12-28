"use client";

import { Fragment, useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Headset from "icons/Headset";
import TicketCard from "../ticket-card";
import MessageForm from "../message-form";
import DashboardHeader from "../../dashboard-header";
import { getActiveTicket } from "@/services/ticket.service";
import type { TicketResource } from "@/types/ticket.types";

export function TicketsPageView() {
  const [ticket, setTicket] = useState<TicketResource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchTicket = async () => {
    try {
      setLoading(true);
      const result = await getActiveTicket();
      setTicket(result);
      setShowForm(!result);
    } catch (err: any) {
      setError(err.response?.data?.message || "خطا در دریافت تیکت");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, []);

  if (loading) {
    return (
      <Fragment>
        <DashboardHeader title="تیکت پشتیبانی" Icon={Headset} />
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress />
        </Box>
      </Fragment>
    );
  }

  if (error) {
    return (
      <Fragment>
        <DashboardHeader title="تیکت پشتیبانی" Icon={Headset} />
        <Box py={4} textAlign="center">
          <Typography color="error">{error}</Typography>
        </Box>
      </Fragment>
    );
  }

  return (
    <Fragment>
      <DashboardHeader title="تیکت پشتیبانی" Icon={Headset} />

      {ticket ? (
        <Fragment>
          <TicketCard ticket={ticket} />
          {!showForm && (
            <Box mt={2} textAlign="center">
              <Button variant="contained" onClick={() => setShowForm(true)}>
                پاسخ به تیکت
              </Button>
            </Box>
          )}
          {showForm && <MessageForm onSuccess={fetchTicket} onCancel={() => setShowForm(false)} />}
        </Fragment>
      ) : (
        <Fragment>
          <Box py={4} textAlign="center">
            <Headset sx={{ fontSize: 80, color: "grey.300", mb: 2 }} />
            <Typography variant="h6" color="text.secondary" mb={1}>
              تیکت فعالی وجود ندارد
            </Typography>
            <Typography variant="body2" color="text.disabled" mb={3}>
              برای ارتباط با پشتیبانی تیکت جدید ایجاد کنید
            </Typography>
            <Button variant="contained" onClick={() => setShowForm(true)}>
              ایجاد تیکت جدید
            </Button>
          </Box>
          {showForm && <MessageForm onSuccess={fetchTicket} onCancel={() => setShowForm(false)} />}
        </Fragment>
      )}
    </Fragment>
  );
}
