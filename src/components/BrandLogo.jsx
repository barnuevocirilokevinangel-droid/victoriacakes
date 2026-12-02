import { useState } from "react";

export default function BrandLogo({
  variant = "dark",
  size = "header",
  className = "",
}) {
  const [imgError, setImgError] = useState(false);

  const sizeClass =
    size === "footer"
      ? "h-16 md:h-[72px] w-auto object-contain scale-110 origin-center"
      : "h-14 md:h-16 w-auto object-contain scale-125 origin-left";

  const textColor = variant === "light" ? "text-[#F4ECE3]" : "text-[#2C1B12]";
  const accentColor = variant === "light" ? "text-[#EBDCD0]" : "text-[#A67C52]";

  if (!imgError) {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <img
          src="/logo.png"
          alt="VictoriaCakes"
          className={`${sizeClass} ${
            variant === "dark" ? "mix-blend-multiply" : ""
          }`}
          onError={() => setImgError(true)}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span
        className={`font-display ${
          size === "footer" ? "text-3xl" : "text-2xl sm:text-[1.65rem]"
        } font-bold tracking-tight ${textColor}`}
      >
        victoria<span className={`italic font-semibold ${accentColor}`}>cakes</span>
      </span>
      <span
        className={`text-[9px] uppercase tracking-[0.26em] font-semibold mt-0.5 ${
          variant === "light" ? "text-[#EBDCD0]/80" : "text-[#A67C52]"
        }`}
      >
        Taller Artesanal
      </span>
    </span>
  );
}
