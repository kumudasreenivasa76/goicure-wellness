import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const ThermalSprings = () => (
  <CategoryLandingPage config={categoryPages.thermal} allCategories={allCategoryPages} />
);

export default ThermalSprings;
