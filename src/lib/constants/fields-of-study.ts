export const FIELDS_OF_STUDY = [
  'Computer Science',
  'Data Science',
  'Finance',
  'Accounting',
  'Marketing',
  'Consulting',
  'Strategy',
  'Operations Management',
  'Human Resources',
  'Economics',
  'Law',
  'Medicine',
  'Public Policy',
  'International Relations',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Civil Engineering',
  'Biomedical Engineering',
  'Robotics',
  'Education',
] as const;

export type FieldOfStudy = (typeof FIELDS_OF_STUDY)[number];
