import SeoLandingPage from "@/components/o7/seo/SeoLandingPage";
import { marketPages } from "@/data/seoPages";
import { getMarketMetadata } from "@/utlis/marketMetadata";

const page = marketPages.uk;

export const metadata = getMarketMetadata(page, "uk");

export default function Page() {
  return <SeoLandingPage page={page} relatedTitle="UK services" />;
}
