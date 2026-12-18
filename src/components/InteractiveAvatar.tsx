interface InteractiveAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export function InteractiveAvatar({ src, alt, className = "" }: InteractiveAvatarProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={`shrink-0 rounded-2xl border border-border object-cover shadow-sm ${className}`}
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
