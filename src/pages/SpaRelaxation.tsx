import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const SpaRelaxation = () => (
  <CategoryLandingPage config={categoryPages.spa} allCategories={allCategoryPages} />
);

export default SpaRelaxation;
