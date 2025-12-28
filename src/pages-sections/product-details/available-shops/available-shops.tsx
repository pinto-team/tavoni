import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { StyledCard } from "./styles";
import { SkuResource } from "@/types/product.types";
import { groupSkusByShop } from "@/utils/product";
import { currency } from "lib";
import { t } from "@/utils/translate";
import { useAddToCart } from "@/hooks/useAddToCart";

interface Props {
  skus: SkuResource[];
  productCode: string;
}

const calculateDiscount = (price: number, originalPrice: number): number => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export default function AvailableShops({ skus, productCode }: Props) {
  const shopGroups = groupSkusByShop(skus);
  const { addToCart, loading } = useAddToCart();

  if (shopGroups.length === 0) return null;

  const handleAddToCart = (skuId: number) => {
    addToCart(skuId, 1, productCode);
  };

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h3" sx={{ mb: 3 }}>
        {t("All Sellers")}
      </Typography>

      {shopGroups.map((group) => {
        const bestSku = group.skus.reduce((best, sku) => 
          sku.price < best.price ? sku : best
        );
        
        const hasStock = bestSku.stock > 0;
        const guaranteeText = bestSku.guarantee 
          ? `${bestSku.guarantee.duration} ${t("Month Warranty")}` 
          : t("Warranty Available");
        
        const originalPrice = bestSku.price * 1.18;
        const discount = calculateDiscount(bestSku.price, originalPrice);
        
        return (
          <StyledCard key={group.shop.title}>
            <Box className="shop-info">
              <Typography variant="h6">{group.shop.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {t("Performance")}: {t("Excellent")}
              </Typography>
            </Box>

            <Box className="delivery-info">
              <LocalShippingOutlinedIcon fontSize="small" color="action" />
              <Typography variant="body2">
                {guaranteeText}
              </Typography>
            </Box>

            <Box className="stock-info">
              <Typography 
                variant="body2" 
                color={hasStock ? "success.main" : "error.main"}
              >
                {hasStock ? t("Available") : t("Out of Stock")}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {hasStock ? t("In Stock") : t("Not Available")}
              </Typography>
            </Box>

            <Box className="price-section">
              <Button 
                variant="contained" 
                onClick={() => handleAddToCart(bestSku.id)}
                disabled={loading || !hasStock}
                sx={{ minWidth: 140 }}
              >
                {t("Add to Cart")}
              </Button>
              
              <Box className="price-info">
                {discount > 0 && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                      {currency(originalPrice)}
                    </Typography>
                    <Chip label={`${discount}%`} color="error" size="small" />
                  </Box>
                )}
                <Typography variant="h6" color="primary">
                  {currency(bestSku.price)}
                </Typography>
              </Box>
            </Box>
          </StyledCard>
        );
      })}
    </Box>
  );
}
