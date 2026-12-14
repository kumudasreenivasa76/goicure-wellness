import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const NatureRetreats = () => (
  <CategoryLandingPage config={categoryPages.nature} allCategories={allCategoryPages} />
);

export default NatureRetreats;
