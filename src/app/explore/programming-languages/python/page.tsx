import { pythonCourse } from "@/modules/curriculum/courses";
import { PublicCourse } from "@/modules/catalog/PublicCourse";
export default function Python() {
  return <PublicCourse course={pythonCourse} />;
}
