
import { Translation, OrgNode, Role, User, Course, KnowledgeBlock, Major } from './types';

export const APP_NAME = "Phenikaa Education";

export const translations: Translation = {
  dashboard: { vi: "Trang chủ", en: "Dashboard" },
  orgStructure: { vi: "Cơ cấu tổ chức", en: "Org Structure" },
  userManagement: { vi: "Quản lý người dùng", en: "User Management" },
  staffManagement: { vi: "Quản lý nhân sự", en: "Personnel Management" },
  teacherManagement: { vi: "Quản lý giảng viên", en: "Teacher Management" },
  curriculum: { vi: "Chương trình đào tạo", en: "Curriculum" },
  courseManagement: { vi: "Quản lý học phần", en: "Course Management" },
  majorManagement: { vi: "Quản lý ngành học", en: "Major Management" },
  programDesign: { vi: "Thiết kế chương trình", en: "Program Design" },
  knowledgeBlocks: { vi: "Quản lý khối kiến thức", en: "Knowledge Blocks" },
  tuition: { vi: "Học phí", en: "Tuition" },
  settings: { vi: "Cài đặt", en: "Settings" },
  language: { vi: "Ngôn ngữ", en: "Language" },
  logout: { vi: "Đăng xuất", en: "Logout" },
  welcome: { vi: "Chào mừng bạn đến với Phenikaa Education", en: "Welcome to Phenikaa Education" },
  totalStudents: { vi: "Tổng số sinh viên", en: "Total Students" },
  totalCourses: { vi: "Tổng số khóa học", en: "Total Courses" },
  revenue: { vi: "Doanh thu", en: "Revenue" },
  activePrograms: { vi: "Chương trình đang chạy", en: "Active Programs" },
  add: { vi: "Thêm mới", en: "Add New" },
  edit: { vi: "Sửa", en: "Edit" },
  delete: { vi: "Xóa", en: "Delete" },
  save: { vi: "Lưu", en: "Save" },
  cancel: { vi: "Hủy", en: "Cancel" },
  calculate: { vi: "Tính toán", en: "Calculate" },
  search: { vi: "Tìm kiếm...", en: "Search..." },
  generateAI: { vi: "Gợi ý bởi AI", en: "AI Suggestion" },
  viewDetails: { vi: "Xem chi tiết", en: "View Details" },
  login: { vi: "Đăng nhập", en: "Login" },
  username: { vi: "Tên đăng nhập", en: "Username" },
  password: { vi: "Mật khẩu", en: "Password" },
};

export const DUMMY_MAJORS: Major[] = [
  { id: 'm1', code: '7480101', name: 'Khoa học máy tính', totalCredits: 135, description: 'Đào tạo chuyên sâu về thuật toán, hệ điều hành và AI.' },
  { id: 'm2', code: '7480103', name: 'Kỹ thuật phần mềm', totalCredits: 135, description: 'Tập trung vào quy trình xây dựng và quản lý dự án phần mềm.' },
  { id: 'm3', code: '7480201', name: 'Công nghệ thông tin', totalCredits: 132, description: 'Ứng dụng CNTT trong doanh nghiệp và quản trị mạng.' }
];

export const DUMMY_BLOCKS: KnowledgeBlock[] = [
  { id: 'b1', name: { vi: 'Kiến thức giáo dục đại cương', en: 'General Education' }, code: 'A1', type: 'basic' },
  { id: 'b2', name: { vi: 'Kiến thức cơ sở ngành', en: 'Core Professional' }, code: 'B1', type: 'basic' },
  { id: 'b3', name: { vi: 'Kiến thức chuyên ngành', en: 'Specialized Knowledge' }, code: 'D1', type: 'specialized' }
];

export const DUMMY_COURSES: Course[] = [
  {
    id: '1', code: 'FFS702001', name: 'Pháp luật đại cương', credits: 2, blockId: 'b1', blockType: 'basic',
    description: 'Kiến thức cơ bản về nhà nước và pháp luật.', type: 'mandatory', department: 'Khoa Khoa học cơ bản'
  },
  {
    id: '2', code: 'FEL702075', name: 'Tiếng anh cơ bản 1', credits: 2, blockId: 'b1', blockType: 'basic',
    description: 'Rèn luyện các kỹ năng tiếng Anh cơ bản.', type: 'mandatory', department: 'Trường Ngôn ngữ'
  },
  {
    id: '19', code: 'CSE703107', name: 'Cơ sở lập trình', credits: 3, blockId: 'b2', blockType: 'basic',
    description: 'Nhập môn lập trình C/C++.', type: 'mandatory', department: 'Khoa CNTT'
  },
  {
    id: '37', code: 'CSE703064', name: 'Xây dựng ứng dụng web', credits: 3, blockId: 'b3', blockType: 'specialized',
    description: 'Phát triển ứng dụng web hiện đại.', type: 'mandatory', department: 'Khoa CNTT'
  }
];

export const PHENIKAA_ORG: OrgNode = {
  id: '1',
  name: { vi: 'Đại học Phenikaa', en: 'Phenikaa University' },
  code: 'PU',
  type: 'university',
  head: 'GS. TS. Phạm Thành Huy',
  children: [
    {
      id: '3',
      name: { vi: 'Trường Công nghệ', en: 'School of Computing' },
      code: 'SOC',
      type: 'school',
      head: 'GS. TS. Nguyễn Xuân Anh',
      children: [
        { id: '33', name: { vi: 'Khoa Công nghệ phần mềm', en: 'Dept of Software Engineering' }, code: 'SE', type: 'department', head: 'PGS. TS. Trần Xuân Tú' },
      ]
    }
  ]
};

export const DUMMY_USERS: User[] = [
  { id: '1', employeeId: 'PK-001', name: 'Nguyễn Văn An', email: 'an.nv@phenikaa-uni.edu.vn', phone: '0987654321', role: Role.ADMIN, department: 'Phòng Hành chính', position: 'Trưởng phòng', joinDate: '2020-01-15', status: 'active' },
];
