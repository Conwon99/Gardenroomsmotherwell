import { services } from "../data/services";
import { SITE } from "../data/site";
const paths = ["/", ...services.map((s) => s.path), "/planning-permission/", "/building-warrants/", "/garden-room-prices/", "/projects/", "/faq/", "/contact/", "/privacy/"];
export function GET() {
  const d = new Date().toISOString().slice(0, 10);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${SITE.url}${p}</loc><lastmod>${d}</lastmod></url>`).join("\n")}\n</urlset>`, { headers: { "Content-Type": "application/xml" } });
}
