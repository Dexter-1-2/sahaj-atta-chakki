import { useState } from "react";
import { Wheat } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

export default function SafeImage({ src, alt, className = "", loading = "lazy" }: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-beige to-wheat-light/40 ${className}`}>
        <Wheat className="w-10 h-10 text-wheat-dark/50" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
