
export type Language = 'vi' | 'en';

export enum Role {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STAFF = 'STAFF',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  department: string;
  position: string;
  joinDate: string;
  status: 'active' | 'on_leave' | 'terminated';
  avatar?: string;
}

export interface OrgNode {
  id: string;
  name: { vi: string; en: string };
  code: string;
  type: 'university' | 'school' | 'department';
  head?: string;
  children?: OrgNode[];
}

export interface KnowledgeBlock {
  id: string;
  name: { vi: string; en: string };
  code: string; // e.g., A1, B1
  type: 'basic' | 'specialized';
}

export interface Major {
  id: string;
  code: string;
  name: string;
  totalCredits: number;
  description: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  description: string;
  prerequisites?: string[]; // Array of course codes
  type: 'mandatory' | 'elective';
  department: string;
  blockId?: string; // Links to KnowledgeBlock.id
  blockType?: 'basic' | 'specialized';
}

export interface Curriculum {
  id: string;
  major: string;
  totalCredits: number;
  courses: Course[];
}

export interface Translation {
  [key: string]: {
    vi: string;
    en: string;
  };
}
