import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const YogaRetreats = () => (
  <CategoryLandingPage config={categoryPages.yoga} allCategories={allCategoryPages} />
);

export default YogaRetreats;
