"use client";

import Button from "@mui/material/Button";
import { SkuResource } from "@/types/product.types";
import { useAddToCart } from "@/hooks/useAddToCart";
import { t } from "@/utils/translate";

// ================================================================
type Props = { selectedSku: SkuResource | null; productCode: string };
// ================================================================

export default function AddToCart({ selectedSku, productCode }: Props) {
  const { addToCart, loading } = useAddToCart();

  const handleAddToCart = () => {
    if (!selectedSku) return;
    addToCart(selectedSku.id, 1, productCode);
  };

  const isDisabled = !selectedSku || selectedSku.stock === 0;

  return (
    <Button
      color="primary"
      variant="contained"
      disabled={isDisabled || loading}
      onClick={handleAddToCart}
      sx={{ mb: 4.5, px: "1.75rem", height: 40 }}>
      {!selectedSku ? t("Select Variant") : selectedSku.stock === 0 ? t("Out of Stock") : t("Add to Cart")}
    </Button>
  );
}
