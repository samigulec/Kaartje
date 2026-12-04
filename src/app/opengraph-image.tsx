import { renderOgImage, OG_SIZE } from "@/components/og/OgImage";
import { t } from "@/i18n";

export const alt = t.seo.homeTitle;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ title: t.seo.homeTitle, background: "#EAF2FF" });
}
