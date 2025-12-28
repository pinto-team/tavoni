"use client";

import Typography from "@mui/material/Typography";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { BrandResource } from "@/types/product.types";

interface Props {
  brands: BrandResource[];
  selected: string[];
  onChange: (brands: string[]) => void;
}

export default function BrandFilter({ brands, selected, onChange }: Props) {
  const handleChange = (brandCode: string, checked: boolean) => {
    if (checked) {
      onChange([...selected, brandCode]);
    } else {
      onChange(selected.filter(b => b !== brandCode));
    }
  };

  return (
    <div>
      <Typography variant="subtitle2" mb={2}>برند</Typography>
      
      <FormGroup>
        {brands?.map((brand) => (
          <FormControlLabel
            key={brand.code}
            control={
              <Checkbox
                checked={selected?.includes(brand.code) || false}
                onChange={(e) => handleChange(brand.code, e.target.checked)}
                size="small"
              />
            }
            label={brand.title}
          />
        ))}
      </FormGroup>
    </div>
  );
}
