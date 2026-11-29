import SeoLandingPage from "@/components/o7/seo/SeoLandingPage";
import { marketPages } from "@/data/seoPages";
import { getMarketMetadata } from "@/utlis/marketMetadata";

const page = marketPages.allemagne;

export const metadata = getMarketMetadata(page, "allemagne");

export default function Page() {
  return <SeoLandingPage page={page} relatedTitle="Leistungen in Deutschland" />;
}
