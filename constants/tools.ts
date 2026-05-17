export type ToolId =
  | 'gpa-calc'
  | 'registration'
  | 'fee-portal'
  | 'ta-directory'
  | 'exam-schedule'
  | 'societies';

export type Tool = {
  id: ToolId;
  label: string;
  shortLabel: string;
  description: string;
  detail: string;
  color: string;
  tint: string;
  iconName: string; // maps to lucide icon name in explore.tsx
};

export const TOOLS: Tool[] = [
  {
    id: 'gpa-calc',
    label: 'GPA Calculator',
    shortLabel: 'GPA Calc',
    description: 'Estimate semester & cumulative GPA',
    detail: 'Add your courses, credit hours, and expected grades to preview your standing before the semester ends.',
    color: '#1A3F6F',
    tint: '#E8EFF7',
    iconName: 'Calculator',
  },
  {
    id: 'registration',
    label: 'Course Registration',
    shortLabel: 'Registration',
    description: 'Course picks, add/drop & deadlines',
    detail: 'Step-by-step guide for selecting courses, handling pre-requisite issues, and navigating add/drop windows.',
    color: '#1A7F5A',
    tint: '#E6F4EF',
    iconName: 'BookOpen',
  },
  {
    id: 'fee-portal',
    label: 'Fee Portal',
    shortLabel: 'Fee Portal',
    description: 'Challans, dues, aid & payment help',
    detail: 'Track your semester dues, understand challan submission steps, and find out what aid you qualify for.',
    color: '#B45309',
    tint: '#FEF3C7',
    iconName: 'CreditCard',
  },
  {
    id: 'ta-directory',
    label: 'TA Directory',
    shortLabel: 'TA Directory',
    description: 'Find office hours & course support',
    detail: 'Look up teaching assistants by course, find office hours, and know exactly who to contact for lab help.',
    color: '#0D2B4E',
    tint: '#E8EFF7',
    iconName: 'Users',
  },
  {
    id: 'exam-schedule',
    label: 'Exam Schedule',
    shortLabel: 'Exam Schedule',
    description: 'Dates, rooms & exam-day rules',
    detail: 'See your personalised exam timetable, room assignments, and the rules you need to know before walking in.',
    color: '#1A7F5A',
    tint: '#E6F4EF',
    iconName: 'Calendar',
  },
  {
    id: 'societies',
    label: 'Societies & Clubs',
    shortLabel: 'Societies',
    description: 'Clubs, events, teams & leadership',
    detail: 'Explore active societies, find upcoming events, and learn how to join or start a new club.',
    color: '#1A3F6F',
    tint: '#E8EFF7',
    iconName: 'Award',
  },
];

export function getToolById(id: string): Tool | undefined {
  return TOOLS.find(t => t.id === id);
}