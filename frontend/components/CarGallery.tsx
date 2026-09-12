"use client";

import { useState } from "react";
import { apiOrigin } from "@/lib/api";
import CarImage from "./CarImage";

export default function CarGallery({ images, label }: { images: string[]; label: string }) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-[16/10] overflow-hidden rounded-xl2">
        <CarImage images={[]} label={label} />
      </div>
    );
  }

  const src = images[active].startsWith("http") ? images[active] : `${apiOrigin()}${images[active]}`;

  return (
    <div>
      <div className="aspect-[16/10] overflow-hidden rounded-xl2 bg-brand-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={label} className="h-full w-full object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, i) => {
            const thumbSrc = img.startsWith("http") ? img : `${apiOrigin()}${img}`;
            return (
              <button
                key={img}
                onClick={() => setActive(i)}
                className={`h-16 w-20 flex-shrink-0 overflow-hidden rounded-xl border-2 ${
                  active === i ? "border-accent-500" : "border-transparent"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumbSrc} alt={`${label} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
