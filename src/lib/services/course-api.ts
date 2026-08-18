import { courses } from '$lib/data/courses';
import type { Course } from '$lib/types';

const wait = () => new Promise<void>((resolve) => window.setTimeout(resolve, 500));

export const getCourses = async (): Promise<Course[]> => {
  await wait();
  if (import.meta.env.DEV) console.log('courses loaded', courses.length);
  return courses;
};
