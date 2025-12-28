'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Grid from '@mui/material/Grid';
import { Box, Button, Typography, CircularProgress, Card } from '@mui/material';
import { useSnackbar } from 'notistack';
import { GatewaySelector } from '@/components/checkout/GatewaySelector';
import { ShipmentSelector } from '@/components/checkout/ShipmentSelector';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { CountdownTimer } from '@/components/checkout/CountdownTimer';

import { useCountdown } from '@/hooks/useCountdown';
import { orderService } from '@/services/order.service';
import { OrderResource, OrderCreateResponse, CargoMethodSelection } from '@/types/order.types';

export default function PaymentPageViewNew() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();
  
  const [selectedGatewayId, setSelectedGatewayId] = useState<number | null>(null);
  const [cargoSelections, setCargoSelections] = useState<CargoMethodSelection[]>([]);
  const [order, setOrder] = useState<OrderResource | OrderCreateResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [orderLoading, setOrderLoading] = useState(true);

  const gateways = (order && 'gateways' in order) ? order.gateways : [];
  const gatewaysLoading = false;
  const gatewaysError = gateways.length === 0 ? 'درگاه پرداختی موجود نیست' : null;
  const { seconds, isExpired } = useCountdown(600);

  const orderId = searchParams.get('orderId') || '';
  const orderCode = searchParams.get('orderCode') || searchParams.get('code') || '';

  useEffect(() => {
    if (isExpired) {
      enqueueSnackbar('زمان پرداخت به پایان رسید', { variant: 'error' });
      router.push('/cart');
    }
  }, [isExpired]);

  useEffect(() => {
    if (!orderId && !orderCode) {
        console.log("here is here")
      router.push('/checkout');
        console.log("here is here again ")
      return;
    }

    const storedOrder = localStorage.getItem('checkout_order');
    console.log(storedOrder)
    if (storedOrder) {
      const data = JSON.parse(storedOrder);
      setOrder(data);
      setOrderLoading(false);
    } else {
        console.log("test is here")
      setOrderLoading(false);
      router.push('/checkout');
    }
  }, []);

  const handleProceedToPayment = async () => {
    if (!selectedGatewayId) {
      enqueueSnackbar('لطفا یک درگاه پرداخت انتخاب کنید', { variant: 'warning' });
      return;
    }

    const shipments = (order && 'shipments' in order) ? order.shipments : [];
    if (shipments.length > 0 && cargoSelections.length !== shipments.length) {
      enqueueSnackbar('لطفا روش ارسال را برای تمام مرسوله‌ها انتخاب کنید', { variant: 'warning' });
      return;
    }

    if (!order) return;

    try {
      setLoading(true);
      const response = await orderService.updateOrder(order.id, {
        cargo_methods: cargoSelections,
        gateway_id: selectedGatewayId,
      });

      if (response.payment_url) {
        window.location.href = response.payment_url;
      } else {
        enqueueSnackbar('خطا در دریافت لینک پرداخت', { variant: 'error' });
      }
    } catch (err: any) {
      enqueueSnackbar(err.response?.data?.message || 'خطا در ایجاد پرداخت', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  if (orderLoading) {
    return (
      <Box display="flex" justifyContent="center" py={8}>
        <CircularProgress />
      </Box>
    );
  }

  if (!order) return null;

  return (
    <>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4">پرداخت</Typography>
        <CountdownTimer seconds={seconds} />
      </Box>

      <Grid container flexWrap="wrap-reverse" spacing={3}>
        <Grid size={{ md: 8, xs: 12 }}>
          {/* Shipment Selection */}
          {order && 'shipments' in order && order.shipments && order.shipments.length > 0 && (
            <Card
              elevation={0}
              sx={{
                p: 3,
                mb: 3,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "grey.50"
              }}>
              <Typography variant="h6" gutterBottom>
                انتخاب روش ارسال
              </Typography>
              
              <ShipmentSelector
                shipments={order.shipments}
                orderTotal={order.total_price}
                onSelectionChange={setCargoSelections}
              />
            </Card>
          )}

          {/* Gateway Selection */}
          <Card
            elevation={0}
            sx={{
              p: 3,
              border: "1px solid",
              borderColor: "divider",
              backgroundColor: "grey.50"
            }}>
            <Typography variant="h6" gutterBottom>
              انتخاب درگاه پرداخت
            </Typography>
            
            <GatewaySelector
              gateways={gateways}
              selectedGatewayId={selectedGatewayId}
              onSelect={setSelectedGatewayId}
              loading={gatewaysLoading}
              error={gatewaysError}
            />
          </Card>
        </Grid>

        <Grid size={{ md: 4, xs: 12 }}>
          <OrderSummary
            orderCode={order.code}
            subtotal={order.total_price - order.cargo_price + order.off_price}
            shipping={order.cargo_price}
            discount={order.off_price}
            total={order.paid_price}
            onProceed={handleProceedToPayment}
            loading={loading}
            disabled={!selectedGatewayId || gatewaysLoading}
          />
        </Grid>
      </Grid>
    </>
  );
}
