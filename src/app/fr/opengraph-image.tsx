import { renderBrandImage } from "../brand-image";

export const alt = "SRVN — Votre guide resto IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderBrandImage(["Votre", "guide resto", "IA"]);
}
