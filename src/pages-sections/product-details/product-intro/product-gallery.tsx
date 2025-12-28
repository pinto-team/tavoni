"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { ImageResource } from "@/types/product.types";
// STYLED COMPONENTS
import { PreviewImage, ProductImageWrapper } from "./styles";

export default function ProductGallery({ images }: { images: (ImageResource | undefined)[] }) {
  const [currentImage, setCurrentImage] = useState(0);
  const validImages = images.filter((img): img is ImageResource => !!img);

  if (validImages.length === 0) return null;

  return (
    <Fragment>
      <ProductImageWrapper>
        {validImages[currentImage].thumb_url && validImages[currentImage].thumb_url.trim() !== '' && (
          <Image 
            fill 
            alt="product" 
            src={validImages[currentImage].thumb_url} 
            sizes="(400px 400px)" 
          />
        )}
      </ProductImageWrapper>

      <div className="preview-images">
        {validImages.map((img, ind) => (
          img.thumb_url && img.thumb_url.trim() !== '' && (
            <PreviewImage
              key={ind}
              onClick={() => setCurrentImage(ind)}
              selected={currentImage === ind}>
              <Image fill alt="product" src={img.thumb_url} sizes="(48px 48px)" />
            </PreviewImage>
          )
        ))}
      </div>
    </Fragment>
  );
}
