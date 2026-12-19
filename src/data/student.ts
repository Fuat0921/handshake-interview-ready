import type { StudentProfile } from '../types';

export const FICTIONAL_STUDENT: StudentProfile = {
  id: 'student-maya-lin-demo',
  name: 'Maya Lin',
  initials: 'ML',
  school: 'State University of California (Fictional)',
  major: 'Computer Science, B.S.',
  gradYear: 'Class of 2027',
  gpa: '3.7 / 4.0',
  location: 'San Jose, CA',
  email: 'maya.lin@example-university.edu',
  skills: [
    'Python',
    'Data Structures',
    'Algorithms',
    'TypeScript',
    'SQL',
    'Git',
    'Linux',
  ],
  isFictional: true,
};
