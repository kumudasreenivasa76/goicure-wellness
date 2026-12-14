import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const DetoxPrograms = () => (
  <CategoryLandingPage config={categoryPages.detox} allCategories={allCategoryPages} />
);

export default DetoxPrograms;
