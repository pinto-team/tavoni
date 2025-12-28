import Link from "next/link";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import East from "@mui/icons-material/East";
import TableRow from "../table-row";
import { currency } from "lib";
import type { OrderResource } from "@/types/order.types";

type Props = { order: OrderResource };

const STATUS_MAP: Record<number, { label: string; color: "default" | "secondary" | "info" | "success" | "error" }> = {
  0: { label: "در انتظار", color: "secondary" },
  1: { label: "در حال پردازش", color: "info" },
  2: { label: "ارسال شده", color: "info" },
  3: { label: "تحویل داده شده", color: "success" },
  4: { label: "لغو شده", color: "error" },
  5: { label: "مرجوع شده", color: "error" }
};

export default function OrderRow({ order }: Props) {
  const statusInfo = STATUS_MAP[order.status] || { label: "نامشخص", color: "default" };

  return (
    <Link href={`/orders/${order.code}`}>
      <TableRow elevation={0} sx={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr" }}>
        <Typography noWrap variant="h5">
          #{order.code}
        </Typography>

        <Box textAlign={{ sm: "center", xs: "right" }}>
          <Chip size="small" label={statusInfo.label} color={statusInfo.color} />
        </Box>

        <Typography noWrap variant="body1" sx={{ textAlign: { sm: "center", xs: "left" } }}>
          {new Date(order.created_at).toLocaleDateString("fa-IR")}
        </Typography>

        <Typography
          variant="body1"
          fontWeight={500}
          sx={{ textAlign: { sm: "center", xs: "right" } }}>
          {currency(order.total_price)}
        </Typography>

        <Box justifyContent="end" display={{ sm: "inline-flex", xs: "none" }}>
          <IconButton>
            <East className="east" fontSize="small" />
          </IconButton>
        </Box>
      </TableRow>
    </Link>
  );
}
