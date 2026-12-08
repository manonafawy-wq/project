// Study plan structure: 4 years x 2 semesters, 3 editable course
// placeholders per semester. NO real course names, sequences, or
// prerequisites are invented — names live in user storage only.
export const YEARS = [1, 2, 3, 4];
export const SEMESTERS = [1, 2];
export const COURSES_PER_SEMESTER = 3;

// Sections of the course template, in display order.
export const COURSE_SECTIONS = [
  "intro",
  "importance",
  "objectives",
  "prerequisites",
  "related",
  "concepts",
  "terminology",
  "people",
  "standards",
  "references",
  "databases",
  "examples",
  "reading",
  "quiz",
];

export function makeCourseId(year, semester, index) {
  return `y${year}-s${semester}-c${index}`;
}

export function defaultCourseName(lang, year, semester, index) {
  const n = (year - 1) * 6 + (semester - 1) * 3 + index + 1;
  const template = {
    ar: "مقرر {n}",
    en: "Course {n}",
  };
  return template[lang].replace("{n}", String(n));
}

export function courseIdToKey(id) {
  return `course:${id}`;
}
