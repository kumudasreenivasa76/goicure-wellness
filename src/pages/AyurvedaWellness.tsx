import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const AyurvedaWellness = () => (
  <CategoryLandingPage config={categoryPages.ayurveda} allCategories={allCategoryPages} />
);

export default AyurvedaWellness;
