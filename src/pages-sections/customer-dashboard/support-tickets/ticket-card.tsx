import { format } from "date-fns/format";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import FlexBox from "components/flex-box/flex-box";
import type { TicketResource } from "@/types/ticket.types";

type Props = { ticket: TicketResource };

export default function TicketCard({ ticket }: Props) {
  return (
    <Card
      elevation={0}
      sx={{
        p: 0,
        mb: 2,
        border: "1px solid",
        borderColor: "grey.100"
      }}>
      <Box px={2.5} py={2} bgcolor="grey.50">
        <FlexBox alignItems="center" gap={1}>
          <Chip label={ticket.status_label} size="small" color="info" />
          <Typography variant="body2" color="text.secondary">
            {format(new Date(ticket.created_at), "yyyy/MM/dd")}
          </Typography>
        </FlexBox>
      </Box>

      {ticket.replies?.map((reply) => (
        <Box key={reply.id} px={2.5} py={2} borderTop="1px solid" borderColor="grey.100">
          <FlexBox gap={2} mb={1}>
            <Avatar src={reply.sender?.avatar} sx={{ width: 40, height: 40 }}>
              {reply.sender?.name?.[0] || "?"}
            </Avatar>
            <Box flex={1}>
              <Typography variant="body1" fontWeight={500}>
                {reply.sender?.name || "نامشخص"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {format(new Date(reply.created_at), "yyyy/MM/dd HH:mm")}
              </Typography>
            </Box>
          </FlexBox>
          <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
            {reply.description}
          </Typography>
          {reply.uploads?.length > 0 && (
            <FlexBox gap={1} mt={2}>
              {reply.uploads.map((upload) => (
                <Avatar
                  key={upload.id}
                  src={upload.thumb_url}
                  variant="rounded"
                  sx={{ width: 60, height: 60, cursor: "pointer" }}
                  onClick={() => window.open(upload.main_url, "_blank")}
                />
              ))}
            </FlexBox>
          )}
        </Box>
      ))}
    </Card>
  );
}
