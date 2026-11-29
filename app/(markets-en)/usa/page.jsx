import SeoLandingPage from "@/components/o7/seo/SeoLandingPage";
import { marketPages } from "@/data/seoPages";
import { getMarketMetadata } from "@/utlis/marketMetadata";

const page = marketPages.usa;

export const metadata = getMarketMetadata(page, "usa");

export default function Page() {
  return <SeoLandingPage page={page} relatedTitle="US services" />;
}
