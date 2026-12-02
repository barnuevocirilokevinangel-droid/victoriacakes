import { useState, useEffect, useMemo } from "react";
import { CakeSlice } from "lucide-react";

export default function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = "",
  fallbackLabel = "VictoriaCakes",
  loading = "lazy",
}) {
  const candidates = useMemo(() => {
    const list = [];
    if (src) list.push(src);
    if (Array.isArray(fallbackSrc)) {
      fallbackSrc.forEach((item) => {
        if (item && !list.includes(item)) list.push(item);
      });
    } else if (fallbackSrc && !list.includes(fallbackSrc)) {
      list.push(fallbackSrc);
    }
    return list;
  }, [src, fallbackSrc]);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [src, fallbackSrc]);

  const currentSrc = index < candidates.length ? candidates[index] : null;

  const handleError = () => {
    setIndex((prev) => prev + 1);
  };

  if (!currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EBDCD0] via-[#F4ECE3] to-[#DFC8B4] text-[#2C1B12] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-[#2C1B12]/10 flex items-center justify-center mb-3">
          <CakeSlice className="w-6 h-6 text-[#A67C52]" />
        </div>
        <span className="font-display italic text-lg font-semibold text-[#2C1B12]">
          {fallbackLabel}
        </span>
        <span className="text-xs text-[#2C1B12]/65 mt-1">
          Pastelería Artesanal
        </span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      className={className}
      onError={handleError}
    />
  );
}
