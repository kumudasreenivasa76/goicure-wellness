import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const WomensHealth = () => (
  <CategoryLandingPage config={categoryPages.womensHealth} allCategories={allCategoryPages} />
);

export default WomensHealth;
