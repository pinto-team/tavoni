import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import TableRow from "../table-row";
import DeleteAddressBtn from "./delete-btn";
import { AddressResource } from "@/types/address.types";

type Props = { 
  address: AddressResource;
  onUpdate: () => void;
  onEdit: (address: AddressResource) => void;
};

export default function AddressListItem({ address, onUpdate, onEdit }: Props) {
  const fullAddress = `${address.region?.title || ''} - ${address.district} - ${address.street}`;
  
  return (
    <TableRow elevation={0}>
      <Box>
        <Typography fontWeight={500} variant="body1" mb={0.5}>
            نام:
        </Typography>
        <Typography variant="body2" color="text.secondary">
           {address.title}
        </Typography>
      </Box>

      <Box>
        <Typography variant="body2" color="text.secondary" mb={0.5}>
          موبایل
        </Typography>
        <Typography variant="body1">
          {address.mobile}
        </Typography>
      </Box>

      <Box flex={1}>
        <Typography variant="body2" color="text.secondary" mb={0.5}>
          آدرس
        </Typography>
        <Typography variant="body1">
          {fullAddress}
        </Typography>
      </Box>

      <Box>
        <Typography variant="body2" color="text.secondary" mb={0.5}>
          کد پستی
        </Typography>
        <Typography variant="body1">
          {address.postal}
        </Typography>
      </Box>

      <Box textAlign="right" display="flex" gap={1}>
        <IconButton onClick={() => onEdit(address)} size="small" color="primary">
          <EditIcon fontSize="small" />
        </IconButton>
        <DeleteAddressBtn id={address.id} onDelete={onUpdate} />
      </Box>
    </TableRow>
  );
}
