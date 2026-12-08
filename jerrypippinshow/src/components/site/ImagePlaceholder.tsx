import { useState } from "react";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

interface Props {
  id: string;
  width: number;
  height: number;
  format: string;
  falSize: string;
  model: string;
  prompt: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

const showPlaceholders = import.meta.env["VITE_SHOW_PLACEHOLDERS"] !== "false";

export function ImagePlaceholder({ id, width, height, format, falSize, model, prompt, alt, className, priority }: Props) {
  const [copied, setCopied] = useState(false);
  const url = images[id];

  if (url || !showPlaceholders) {
    if (!url) return <div className={cn("bg-muted", className)} style={{ aspectRatio: `${width} / ${height}` }} aria-hidden />;
    return (
      <img
        src={url}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        className={cn("h-auto w-full object-cover", className)}
        style={{ aspectRatio: `${width} / ${height}` }}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${alt}`}
      className={cn("flex w-full flex-col gap-1 overflow-auto rounded-lg border-2 border-dashed border-muted-foreground/50 bg-card p-3 text-sm text-muted-foreground", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <p className="font-heading font-bold text-foreground">{id}</p>
      <p>{width} x {height} px, {format}</p>
      <p>Generate at: {falSize}</p>
      <p>Model: {model}</p>
      <p className="text-xs leading-snug">{prompt}</p>
      <button
        type="button"
        onClick={() => {
          void navigator.clipboard.writeText(prompt).then(() => setCopied(true));
        }}
        className="mt-auto min-h-11 self-start rounded-md border border-border bg-background px-3 font-medium text-foreground hover:bg-tint"
      >
        {copied ? "Copied" : "Copy prompt"}
      </button>
    </div>
  );
}
