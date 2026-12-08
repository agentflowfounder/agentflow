import { imageSpecs } from "@/data/images";
import { ImagePlaceholder } from "./ImagePlaceholder";

// Renders an ImagePlaceholder using the spec registered for an id in src/data/images.ts.
export function SpecImage({ id, className, priority }: { id: string; className?: string; priority?: boolean }) {
  const spec = imageSpecs[id];
  if (!spec) return null;
  return <ImagePlaceholder id={id} {...spec} {...(className ? { className } : {})} {...(priority ? { priority } : {})} />;
}
