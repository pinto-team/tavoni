"use client";

import { Box, Card, Typography, Divider, Stack } from "@mui/material";
import { OrderCreateResponse, CargoMethodSelection } from "@/types/order.types";
import CargoMethodSelector from "./CargoMethodSelector";

interface OrderDraftSummaryProps {
  order: OrderCreateResponse;
  cargoSelections: CargoMethodSelection[];
  onCargoChange: (shipmentId: number, methodId: number) => void;
}

export default function OrderDraftSummary({ order, cargoSelections, onCargoChange }: OrderDraftSummaryProps) {
  return (
    <Box>
      {order.shipments.map((shipment) => (
        <Card key={shipment.id} sx={{ mb: 2, p: 2 }}>
          <Typography variant="h6" gutterBottom>
            {shipment.shop.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {shipment.type_label} - {shipment.code}
          </Typography>
          
          <Divider sx={{ my: 2 }} />
          
          {shipment.items.map((item) => (
            <Stack key={item.id} direction="row" justifyContent="space-between" mb={1}>
              <Typography>{item.sku.title} × {item.quantity}</Typography>
              <Typography fontWeight={600}>{item.price.toLocaleString()} تومان</Typography>
            </Stack>
          ))}
          
          <Divider sx={{ my: 2 }} />
          
          <Typography variant="subtitle2" gutterBottom>
            Select Shipping Method:
          </Typography>
          <CargoMethodSelector
            shipment={shipment}
            selectedMethodId={cargoSelections.find(s => s.shipment_id === shipment.id)?.shop_cargo_method_id || null}
            onChange={(methodId) => onCargoChange(shipment.id, methodId)}
          />
        </Card>
      ))}
      
      <Card sx={{ p: 2, bgcolor: "primary.light" }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="h6">Total:</Typography>
          <Typography variant="h6" fontWeight={700}>{order.total_price.toLocaleString()} تومان</Typography>
        </Stack>
      </Card>
    </Box>
  );
}
