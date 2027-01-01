import { renderBrandImage } from "../brand-image";

export const alt = "SRVN — Vos restos, vos souvenirs, au même endroit.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderBrandImage(["Vos restos,", "vos souvenirs,", "au même endroit."]);
}
