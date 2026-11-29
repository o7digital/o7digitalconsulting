import SeoLandingPage from "@/components/o7/seo/SeoLandingPage";
import { marketPages } from "@/data/seoPages";
import { getMarketMetadata } from "@/utlis/marketMetadata";

const page = marketPages.italie;

export const metadata = getMarketMetadata(page, "italie");

export default function Page() {
  return <SeoLandingPage page={page} relatedTitle="Servizi in Italia" />;
}
