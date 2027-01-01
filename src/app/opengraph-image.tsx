import { renderBrandImage } from "./brand-image";

export const alt = "SRVN — Your restaurant journey, in one place.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderBrandImage(["Your", "restaurant journey,", "in one place."]);
}
