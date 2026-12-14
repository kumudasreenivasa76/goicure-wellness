import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const MedicalWellness = () => (
  <CategoryLandingPage config={categoryPages.medical} allCategories={allCategoryPages} />
);

export default MedicalWellness;
