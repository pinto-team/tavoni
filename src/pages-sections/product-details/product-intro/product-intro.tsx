import Link from "next/link";
// MUI
import Grid from "@mui/material/Grid";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
// LOCAL CUSTOM COMPONENTS
import AddToCart from "./add-to-cart";
import ProductGallery from "./product-gallery";
import ProductVariantSelector from "./product-variant-selector";
// CUSTOM UTILS LIBRARY FUNCTION
import { currency } from "lib";
// STYLED COMPONENTS
import { StyledRoot } from "./styles";
// TYPES
import { ProductResource, SkuResource } from "@/types/product.types";
import { VariantGroup } from "@/utils/product";
// UTILS
import { calculateAverageRating, getStockStatus, formatPriceRange, getMinPrice, getMaxPrice } from "@/utils/product";
import { t } from "@/utils/translate";

// ================================================================
type Props = { 
  product: ProductResource;
  selectedSku: SkuResource | null;
  variantGroups: VariantGroup[];
  selectedVariants: Record<string, string>;
  onVariantSelect: (attribute: string, value: string) => void;
  isVariantAvailable: (attribute: string, value: string) => boolean;
};
// ================================================================

export default function ProductIntro({ 
  product, 
  selectedSku, 
  variantGroups, 
  selectedVariants, 
  onVariantSelect, 
  isVariantAvailable 
}: Props) {
  const averageRating = calculateAverageRating(product.comments);
  const images = [product.upload, ...(product.attaches || [])];
  
  // Auto-select first SKU if no variants exist
  const effectiveSku = selectedSku || (variantGroups.length === 0 && product.skus.length > 0 ? product.skus[0] : null);
  
  const displayPrice = effectiveSku?.price || product.price || 0;
  const priceRange = formatPriceRange(getMinPrice(product.skus), getMaxPrice(product.skus));
  const stock = effectiveSku ? effectiveSku.stock : product.skus.reduce((sum, sku) => sum + sku.stock, 0);
  const stockStatus = getStockStatus(stock);
  return (
    <StyledRoot>
      <Grid container spacing={3}>
        {/* IMAGE GALLERY AREA */}
        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
          <ProductGallery images={images} />
        </Grid>

        <Grid size={{ lg: 6, md: 6, xs: 12 }}>
          <Typography variant="h1">{product.title}</Typography>

          {/* CATEGORY */}
          {product.categories[0] && (
            <Typography variant="body1">
              {t("Category")}:{" "}
              <Link href={`/category/${product.categories[0].slug}`} style={{ textDecoration: 'none' }}>
                <strong style={{ color: 'inherit', cursor: 'pointer' }}>{product.categories[0].name}</strong>
              </Link>
            </Typography>
          )}

          {/* PRODUCT CODE */}
          <Typography variant="body1">
            {t("Product Code")}: <strong>{product.code}</strong>
          </Typography>

          {/* PRICE RANGE */}
          {!selectedSku && product.skus.length > 1 && (
            <Typography variant="body1" fontSize={20} fontWeight={600} sx={{ my: 1 }}>
              {priceRange}
            </Typography>
          )}

          {/* PRODUCT BRAND */}
          {product.brands[0] && (
            <Typography variant="body1" className="brand">
              {t("Brand")}:{" "}
              <Link href={`/brand/${product.brands[0].code}`} style={{ textDecoration: 'none' }}>
                <strong style={{ color: 'inherit', cursor: 'pointer' }}>{product.brands[0].title}</strong>
              </Link>
            </Typography>
          )}

          {/* PRODUCT RATING */}
          <div className="rating">
            <span>{t("Rated")}:</span>
            <Rating readOnly color="warn" size="small" value={averageRating} />
            <Typography variant="h6">({product.comments?.length || 0})</Typography>
          </div>

          {/* PRODUCT VARIANTS */}
          <ProductVariantSelector 
            variantGroups={variantGroups}
            selectedVariants={selectedVariants}
            onVariantSelect={onVariantSelect}
            isVariantAvailable={isVariantAvailable}
          />

          {/* STOCK STATUS */}
          <Typography variant="body2" color={stock > 0 ? "success.main" : "error.main"} sx={{ mb: 2 }}>
            {t(stockStatus)}
          </Typography>

          {/* SELECTED SKU PRICE */}
          {effectiveSku && (
            <Typography variant="h3" color="primary.main" sx={{ mb: 2 }}>
              {currency(displayPrice)}
            </Typography>
          )}

          {/* ADD TO CART BUTTON */}
          <AddToCart selectedSku={effectiveSku} productCode={product.code} />
        </Grid>
      </Grid>
    </StyledRoot>
  );
}
