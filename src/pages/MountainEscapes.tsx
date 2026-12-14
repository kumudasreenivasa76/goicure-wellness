import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const MountainEscapes = () => (
  <CategoryLandingPage config={categoryPages.mountain} allCategories={allCategoryPages} />
);

export default MountainEscapes;
