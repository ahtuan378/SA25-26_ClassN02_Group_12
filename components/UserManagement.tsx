
import React, { useState, useMemo } from 'react';
import { 
  Plus, Search, Filter, ShieldCheck, User as UserIcon, MoreHorizontal, 
  Mail, Phone, Calendar, Briefcase, ChevronRight, X, ExternalLink, 
  Activity, CheckCircle, Users as UsersIcon, GraduationCap, Trash2, Edit2, AlertTriangle 
} from 'lucide-react';
import { translations } from '../constants';
import { Language, Role, User } from '../types';

interface UserManagementProps {
  lang: Language;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onConfirm: () => void;
  confirmText: string;
  confirmColor?: string;
  icon?: React.ReactNode;
}

const SimpleModal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, onConfirm, confirmText, confirmColor = 'bg-blue-600', icon }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            {icon && <div className="text-blue-600">{icon}</div>}
            <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">{children}</div>
        <div className="flex items-center justify-end p-5 space-x-3 bg-slate-50 border-t border-slate-100">
          <button onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">
            Hủy
          </button>
          <button 
            onClick={onConfirm} 
            className={`px-5 py-2.5 text-sm font-bold text-white rounded-xl shadow-lg transition-all hover:opacity-90 active:scale-95 ${confirmColor}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

const UserManagement: React.FC<UserManagementProps> = ({ lang, users, setUsers }) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'personnel' | 'teachers'>('personnel');

  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
  const [targetUserId, setTargetUserId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    phone: '',
    role: Role.STAFF,
    department: '',
    position: '',
    employeeId: '',
    status: 'active',
  });

  // Delete State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const t = (key: string) => translations[key]?.[lang] || key;

  // Filter Logic
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = 
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        u.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const isTeacher = u.role === Role.TEACHER;
      const matchesCategory = category === 'teachers' ? isTeacher : !isTeacher;
      
      return matchesSearch && matchesCategory;
    });
  }, [users, searchQuery, category]);

  // Handlers
  const openAddForm = () => {
    setFormMode('add');
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: category === 'teachers' ? Role.TEACHER : Role.STAFF,
      department: '',
      position: '',
      employeeId: `PK-${Math.floor(100 + Math.random() * 899)}`,
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0],
    });
    setIsFormOpen(true);
  };

  const openEditForm = (user: User) => {
    setFormMode('edit');
    setTargetUserId(user.id);
    setFormData({ ...user });
    setIsFormOpen(true);
  };

  const openDeleteConfirm = (user: User) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleSaveUser = () => {
    if (!formData.name || !formData.email || !formData.employeeId) {
      alert(lang === 'vi' ? 'Vui lòng điền các thông tin bắt buộc!' : 'Please fill in required fields!');
      return;
    }

    if (formMode === 'add') {
      const newUser = { ...formData, id: Date.now().toString() } as User;
      setUsers(prev => [...prev, newUser]);
    } else if (formMode === 'edit' && targetUserId) {
      setUsers(prev => prev.map(u => u.id === targetUserId ? { ...u, ...formData } as User : u));
    }
    
    setIsFormOpen(false);
    setTargetUserId(null);
  };

  const handleDeleteUser = () => {
    if (userToDelete) {
      setUsers(prev => prev.filter(u => u.id !== userToDelete.id));
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  const getRoleBadge = (role: string) => {
    const base = "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ";
    switch(role) {
        case Role.ADMIN: return base + "bg-rose-50 text-rose-600 border-rose-100";
        case Role.TEACHER: return base + "bg-blue-50 text-blue-600 border-blue-100";
        case Role.STAFF: return base + "bg-amber-50 text-amber-600 border-amber-100";
        default: return base + "bg-slate-50 text-slate-600 border-slate-100";
    }
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500 pb-20">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t('userManagement')}</h2>
          <div className="flex items-center mt-1 text-slate-500 text-sm">
             <span>Phenikaa University</span>
             <ChevronRight size={14} className="mx-2" />
             <span className="font-bold text-blue-600 tracking-tight">
               {category === 'personnel' ? t('staffManagement') : t('teacherManagement')}
             </span>
          </div>
        </div>
        <div className="flex space-x-2">
            <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center shadow-sm">
                <Filter size={16} className="mr-2" /> Lọc
            </button>
            <button 
              onClick={openAddForm}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2.5 rounded-2xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
            >
                <Plus size={20} />
                <span>{category === 'teachers' ? 'Thêm giảng viên' : 'Thêm nhân sự'}</span>
            </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1.5 rounded-[24px] w-fit shadow-inner border border-slate-200/60">
        <button 
          onClick={() => setCategory('personnel')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-[18px] text-sm font-bold transition-all ${category === 'personnel' ? 'bg-white text-blue-600 shadow-md border border-slate-100' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <UsersIcon size={16} />
          <span>{t('staffManagement')}</span>
        </button>
        <button 
          onClick={() => setCategory('teachers')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-[18px] text-sm font-bold transition-all ${category === 'teachers' ? 'bg-white text-blue-600 shadow-md border border-slate-100' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <GraduationCap size={16} />
          <span>{t('teacherManagement')}</span>
        </button>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên, mã số, email..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-[20px] text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition-all font-medium"
            />
          </div>
          <div className="flex items-center space-x-4">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">
                Kết quả: <span className="text-blue-600">{filteredUsers.length}</span> {category === 'teachers' ? 'giảng viên' : 'nhân viên'}
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-[2px] font-black">
                <th className="px-6 py-5">Họ và tên / Email</th>
                <th className="px-6 py-5">Mã định danh</th>
                <th className="px-6 py-5">Vai trò</th>
                <th className="px-6 py-5">Chức vụ / Đơn vị</th>
                <th className="px-6 py-5 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="group hover:bg-slate-50/80 transition-all cursor-default">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center font-black text-sm group-hover:scale-105 transition-transform shadow-sm">
                        {user.name.split(' ').pop()?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{user.name}</p>
                        <p className="text-[11px] text-slate-400 font-medium">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-black text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
                        {user.employeeId}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getRoleBadge(user.role)}>
                        {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-700">{user.position}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{user.department}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-1">
                        <button 
                            onClick={() => openEditForm(user)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                            title="Sửa"
                        >
                            <Edit2 size={18} />
                        </button>
                        <button 
                            onClick={() => openDeleteConfirm(user)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                            title="Xóa"
                        >
                            <Trash2 size={18} />
                        </button>
                        <button 
                            onClick={() => setSelectedUser(user)}
                            className="ml-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                        >
                            Chi tiết
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="p-20 text-center">
                <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mx-auto mb-6 shadow-inner">
                    <Search size={40} />
                </div>
                <h3 className="text-slate-800 font-bold text-lg">Không tìm thấy kết quả</h3>
                <p className="text-slate-500 text-sm mt-1">Hãy thử tìm kiếm với từ khóa khác hoặc chuyển danh mục.</p>
                <button 
                  onClick={() => { setSearchQuery(''); }} 
                  className="text-blue-600 text-sm font-black mt-4 hover:underline underline-offset-4"
                >
                  Xóa từ khóa tìm kiếm
                </button>
            </div>
          )}
        </div>
      </div>

      {/* User Form Modal (Add/Edit) */}
      <SimpleModal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        title={formMode === 'add' ? 'Thêm nhân sự mới' : 'Cập nhật thông tin'}
        onConfirm={handleSaveUser}
        confirmText="Lưu thông tin"
        icon={formMode === 'add' ? <Plus size={20} /> : <Edit2 size={20} />}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Họ và tên *</label>
              <input 
                type="text"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Nguyễn Văn A"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Mã định danh *</label>
              <input 
                type="text"
                value={formData.employeeId}
                onChange={e => setFormData({...formData, employeeId: e.target.value})}
                className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-2xl outline-none font-bold text-blue-600"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Số điện thoại</label>
              <input 
                type="text"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                placeholder="09xx..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Email công vụ *</label>
            <input 
              type="email"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              placeholder="example@phenikaa-uni.edu.vn"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-slate-700"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Chức vụ</label>
              <input 
                type="text"
                value={formData.position}
                onChange={e => setFormData({...formData, position: e.target.value})}
                placeholder="Giảng viên / Trưởng phòng..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Phòng ban / Khoa</label>
              <input 
                type="text"
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
                placeholder="Tên đơn vị..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
              />
            </div>
          </div>
        </div>
      </SimpleModal>

      {/* Delete Confirmation Modal */}
      <SimpleModal 
        isOpen={isDeleteModalOpen} 
        onClose={() => setIsDeleteModalOpen(false)} 
        title="Xác nhận xóa dữ liệu"
        onConfirm={handleDeleteUser}
        confirmText="Xác nhận xóa"
        confirmColor="bg-rose-600"
        icon={<AlertTriangle size={20} className="text-rose-600" />}
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Trash2 size={32} />
          </div>
          <div>
            <p className="text-slate-800 font-bold text-lg">Hành động này không thể hoàn tác!</p>
            <p className="text-slate-500 text-sm mt-1">Dữ liệu của <span className="font-bold text-slate-700">{userToDelete?.name}</span> sẽ bị gỡ bỏ vĩnh viễn khỏi hệ thống quản lý.</p>
          </div>
        </div>
      </SimpleModal>

      {/* Details View Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="relative h-32 bg-gradient-to-r from-blue-600 to-indigo-600">
                <button onClick={() => setSelectedUser(null)} className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 text-white rounded-full transition-colors">
                    <X size={20} />
                </button>
            </div>
            <div className="px-8 pb-10 -mt-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-3xl bg-white p-1 shadow-xl">
                            <div className="w-full h-full rounded-[20px] bg-slate-100 flex items-center justify-center text-blue-600 font-black text-4xl border border-slate-100">
                                {selectedUser.name.split(' ').pop()?.charAt(0)}
                            </div>
                        </div>
                    </div>
                    <div className="flex-1">
                        <h2 className="text-2xl font-black text-slate-800">{selectedUser.name}</h2>
                        <p className="text-blue-600 font-bold flex items-center mt-1">
                            <Briefcase size={14} className="mr-2" />
                            {selectedUser.position}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Email</p>
                           <p className="text-sm font-bold text-slate-700">{selectedUser.email}</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Số điện thoại</p>
                           <p className="text-sm font-bold text-slate-700">{selectedUser.phone || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Đơn vị</p>
                           <p className="text-sm font-bold text-slate-700">{selectedUser.department}</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Mã số</p>
                           <p className="text-sm font-black text-blue-600">{selectedUser.employeeId}</p>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
