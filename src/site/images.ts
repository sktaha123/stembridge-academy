// Brand photography slots. Put files in public/images/<name>.jpg and add the name here.
// Until a file is listed, the procedural artwork is shown instead.
export const AVAILABLE_IMAGES = new Set<string>([
  'program-foundation', 'program-advanced', 'program-personalized', 'program-competitive-exams', 'program-academic-counselling',
  'subject-biology', 'subject-chemistry', 'subject-physics', 'subject-maths',
  // 'home-hero', 'program-foundation', 'program-advanced', 'program-personalized',
  // 'program-competitive-exams', 'program-academic-counselling', 'about', 'how-we-teach',
  // 'homeschooling', 'learning-experiences', 'cta',
]);

export const imageUrl = (name: string) => `/images/${name}.webp`;
export const hasImage = (name?: string) => !!name && AVAILABLE_IMAGES.has(name);
