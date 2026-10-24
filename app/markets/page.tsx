import CategoryPage from "../components/CategoryPage";
import { categoryConfigs } from "../category-config";

export const dynamic = "force-dynamic";

export default function MarketsPage() {
  return <CategoryPage config={categoryConfigs.markets} />;
}
