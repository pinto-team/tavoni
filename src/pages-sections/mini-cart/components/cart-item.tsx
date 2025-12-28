import Link from "next/link";
import Image from "next/image";
// MUI
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import ImageIcon from "@mui/icons-material/Image";
// CUSTOM COMPONENTS
import Trash from "icons/Trash";
import FlexBox from "components/flex-box/flex-box";
// CUSTOM UTILS LIBRARY FUNCTION
import { currency } from "lib";
// CUSTOM DATA MODEL
import { CartItemResource } from "@/types/product.types";

type CartItem = CartItemResource;

// STYLED COMPONENTS
const StyledRoot = styled("div")(({ theme }) => ({
  gap: "1rem",
  display: "flex",
  alignItems: "center",
  padding: "1rem 1.5rem",
  borderBottom: `1px dashed ${theme.palette.divider}`
}));

const StyledAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  borderRadius: 6,
  backgroundColor: theme.palette.grey[100],
  position: 'relative'
}));

const ContentWrapper = styled("div")(() => ({
  flex: 1,
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis"
}));

const QuantityWrapper = styled("div")(({ theme }) => ({
  gap: "0.5rem",
  display: "flex",
  alignItems: "center",
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 6,
  "& .MuiButtonBase-root": {
    height: 24,
    width: 24,
    borderRadius: 6,
    "& svg": { fontSize: 16 }
  }
}));

// ==============================================================
interface Props {
  item: CartItem;
  onCart: (amount: number, product: CartItem) => () => void;
}
// ==============================================================

export default function MiniCartItem({ item, onCart }: Props) {
  const imageUrl = item.sku.product?.upload?.thumb_url || item.sku.upload?.thumb_url;
  const hasImage = !!imageUrl;
  const productCode = item.product?.code || item.sku.product?.code || item.sku.product_code;
  
  return (
    <StyledRoot>
      <Link href={`/products/${productCode}`}>
        <StyledAvatar variant="rounded">
          {hasImage ? (
            <Image 
              alt={item.sku.title} 
              src={imageUrl} 
              fill 
              sizes="80px" 
              style={{ objectFit: 'contain' }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
              <ImageIcon sx={{ fontSize: 40, color: 'grey.400' }} />
            </Box>
          )}
        </StyledAvatar>
      </Link>

      <ContentWrapper>
        <Typography noWrap variant="body1">
          {item.sku.title}
        </Typography>

        <Typography variant="body1" fontWeight={500} sx={{ mt: 0.25, mb: 1.5 }}>
          {currency(item.sku.price * item.quantity)}
        </Typography>

        <FlexBox alignItems="center" justifyContent="space-between" gap={1}>
          <QuantityWrapper>
            <Button
              size="small"
              color="primary"
              variant="text"
              onClick={onCart(item.quantity + 1, item)}>
              <Add fontSize="small" />
            </Button>

            <Typography variant="body1" fontSize={13}>
              {item.quantity}
            </Typography>

            <Button
              size="small"
              color="primary"
              variant="text"
              disabled={item.quantity === 1}
              onClick={onCart(item.quantity - 1, item)}>
              <Remove fontSize="small" />
            </Button>
          </QuantityWrapper>

          <IconButton size="small" onClick={onCart(0, item)}>
            <Trash sx={{ fontSize: "1rem" }} />
          </IconButton>
        </FlexBox>
      </ContentWrapper>
    </StyledRoot>
  );
}
