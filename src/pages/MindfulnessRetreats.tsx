import CategoryLandingPage from '@/components/category/CategoryLandingPage';
import { allCategoryPages, categoryPages } from '@/data/categoryPages';

const MindfulnessRetreats = () => (
  <CategoryLandingPage config={categoryPages.mindfulness} allCategories={allCategoryPages} />
);

export default MindfulnessRetreats;
