import SeoLandingPage from "@/components/o7/seo/SeoLandingPage";
import { marketPages } from "@/data/seoPages";
import { getMarketMetadata } from "@/utlis/marketMetadata";

const page = marketPages.mexique;

export const metadata = getMarketMetadata(page, "mexique");

export default function Page() {
  return <SeoLandingPage page={page} relatedTitle="Servicios en México" />;
}
