
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Sparkles, Loader2, BookOpen, GraduationCap, Search, ChevronRight, 
  Book, Layers, Plus, Filter, Info, X, ShieldAlert, Edit2, Trash2, AlertTriangle, ListFilter, LayoutDashboard, Settings2, Award, CheckCircle2 
} from 'lucide-react';
import { translations } from '../constants';
import { Language, Course, KnowledgeBlock, Major, Role } from '../types';

interface CurriculumProps {
  lang: Language;
  role: Role;
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  blocks: KnowledgeBlock[];
  setBlocks: React.Dispatch<React.SetStateAction<KnowledgeBlock[]>>;
  majors: Major[];
  setMajors: React.Dispatch<React.SetStateAction<Major[]>>;
}

const SimpleModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode; 
  onConfirm: () => void; 
  confirmText: string;
  confirmColor?: string;
  icon?: React.ReactNode;
}> = ({ isOpen, onClose, title, children, onConfirm, confirmText, confirmColor = 'bg-blue-600', icon }) => {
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

const Curriculum: React.FC<CurriculumProps> = ({ lang, role, courses, setCourses, blocks, setBlocks, majors, setMajors }) => {
  const [activeSubTab, setActiveSubTab] = useState<'majors' | 'modules' | 'blocks'>('majors');
  const [searchQuery, setSearchQuery] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const isAdmin = role === Role.ADMIN;
  
  // Course Modals
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isCourseFormOpen, setIsCourseFormOpen] = useState(false);
  const [courseFormMode, setCourseFormMode] = useState<'add' | 'edit'>('add');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState<Course | null>(null);

  // Major Modals
  const [isMajorFormOpen, setIsMajorFormOpen] = useState(false);
  const [majorFormMode, setMajorFormMode] = useState<'add' | 'edit'>('add');
  const [majorFormData, setMajorFormData] = useState<Partial<Major>>({ code: '', name: '', totalCredits: 135, description: '' });
  const [isMajorDeleteModalOpen, setIsMajorDeleteModalOpen] = useState(false);
  const [majorToDelete, setMajorToDelete] = useState<Major | null>(null);

  // Knowledge Block Modals
  const [isBlockFormOpen, setIsBlockFormOpen] = useState(false);
  const [blockFormMode, setBlockFormMode] = useState<'add' | 'edit'>('add');
  const [isBlockDeleteModalOpen, setIsBlockDeleteModalOpen] = useState(false);
  const [blockToDelete, setBlockToDelete] = useState<KnowledgeBlock | null>(null);

  // Form Data
  const [courseFormData, setCourseFormData] = useState<Partial<Course>>({
    code: '', name: '', credits: 3, description: '', type: 'mandatory',
    department: 'Khoa Công nghệ thông tin', prerequisites: [], blockId: ''
  });

  const [blockFormData, setBlockFormData] = useState<Partial<KnowledgeBlock>>({
    name: { vi: '', en: '' }, code: '', type: 'basic'
  });

  const t = (key: string) => translations[key]?.[lang] || key;

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const filteredCourses = useMemo(() => {
    return courses.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [courses, searchQuery]);

  const filteredMajors = useMemo(() => {
    return majors.filter(m => 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.code.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [majors, searchQuery]);

  // Handlers (Only for Admin)
  const openAddCourseForm = (predefinedBlockId?: string) => {
    if (!isAdmin) return;
    setCourseFormMode('add');
    setCourseFormData({
      code: '', name: '', credits: 3, description: '', type: 'mandatory',
      department: 'Khoa Công nghệ thông tin', prerequisites: [], blockId: predefinedBlockId || blocks[0]?.id || ''
    });
    setIsCourseFormOpen(true);
  };

  const openEditCourseForm = (course: Course) => {
    if (!isAdmin) return;
    setCourseFormMode('edit');
    setCourseFormData({ ...course });
    setIsCourseFormOpen(true);
  };

  const handleSaveCourse = () => {
    if (!courseFormData.code || !courseFormData.name || !courseFormData.credits) {
      alert('Vui lòng điền đầy đủ Mã, Tên và Tín chỉ!');
      return;
    }
    const targetBlock = blocks.find(b => b.id === courseFormData.blockId);
    const blockType = targetBlock ? targetBlock.type : 'basic';
    if (courseFormMode === 'add') {
      setCourses(prev => [...prev, { ...courseFormData, id: Date.now().toString(), blockType } as Course]);
    } else {
      setCourses(prev => prev.map(c => c.id === courseFormData.id ? { ...c, ...courseFormData, blockType } as Course : c));
    }
    setIsCourseFormOpen(false);
  };

  const openAddMajorForm = () => {
    if (!isAdmin) return;
    setMajorFormMode('add');
    setMajorFormData({ code: '', name: '', totalCredits: 135, description: '' });
    setIsMajorFormOpen(true);
  };

  const openEditMajorForm = (major: Major) => {
    if (!isAdmin) return;
    setMajorFormMode('edit');
    setMajorFormData({ ...major });
    setIsMajorFormOpen(true);
  };

  const handleSaveMajor = () => {
    if (!majorFormData.code || !majorFormData.name) {
      alert('Vui lòng nhập đầy đủ Mã ngành và Tên ngành!');
      return;
    }
    if (majorFormMode === 'add') {
      setMajors(prev => [...prev, { ...majorFormData, id: Date.now().toString() } as Major]);
      setSuccessMsg("Thêm ngành học mới thành công");
    } else {
      setMajors(prev => prev.map(m => m.id === majorFormData.id ? { ...m, ...majorFormData } as Major : m));
    }
    setIsMajorFormOpen(false);
  };

  const executeDeleteMajor = () => {
    if (majorToDelete) {
      setMajors(prev => prev.filter(m => m.id !== majorToDelete.id));
      setIsMajorDeleteModalOpen(false);
      setMajorToDelete(null);
    }
  };

  const openAddBlockForm = () => {
    if (!isAdmin) return;
    setBlockFormMode('add');
    setBlockFormData({ name: { vi: '', en: '' }, code: '', type: 'basic' });
    setIsBlockFormOpen(true);
  };

  const openEditBlockForm = (block: KnowledgeBlock) => {
    if (!isAdmin) return;
    setBlockFormMode('edit');
    setBlockFormData({ ...block });
    setIsBlockFormOpen(true);
  };

  const handleSaveBlock = () => {
    if (!blockFormData.name?.vi || !blockFormData.code) {
      alert('Vui lòng nhập tên và mã khối kiến thức!');
      return;
    }
    if (blockFormMode === 'add') {
      setBlocks(prev => [...prev, { ...blockFormData, id: Date.now().toString() } as KnowledgeBlock]);
    } else {
      setBlocks(prev => prev.map(b => b.id === blockFormData.id ? { ...b, ...blockFormData } as KnowledgeBlock : b));
    }
    setIsBlockFormOpen(false);
  };

  const handleDeleteBlock = () => {
    if (blockToDelete) {
      setBlocks(prev => prev.filter(b => b.id !== blockToDelete.id));
      setCourses(prev => prev.map(c => c.blockId === blockToDelete.id ? { ...c, blockId: '' } : c));
      setIsBlockDeleteModalOpen(false);
      setBlockToDelete(null);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-left-4 duration-500 pb-20 relative">
      {successMsg && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[200] flex items-center space-x-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl shadow-emerald-500/40 animate-in slide-in-from-top-10 duration-500">
           <CheckCircle2 size={24} />
           <span className="font-bold text-lg">{successMsg}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">{t('curriculum')}</h2>
          <div className="flex items-center mt-1 text-slate-500 text-sm">
             <span>Phenikaa University</span>
             <ChevronRight size={14} className="mx-2" />
             <span className="font-bold text-blue-600 tracking-tight uppercase">
               {activeSubTab === 'majors' ? t('majorManagement') : activeSubTab === 'modules' ? t('courseManagement') : t('knowledgeBlocks')}
             </span>
          </div>
        </div>
        
        {isAdmin && (
          <div className="flex space-x-2">
              <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center shadow-sm">
                  <Filter size={16} className="mr-2" /> Lọc
              </button>
              <button 
                onClick={() => {
                  if (activeSubTab === 'modules') openAddCourseForm();
                  else if (activeSubTab === 'majors') openAddMajorForm();
                  else if (activeSubTab === 'blocks') openAddBlockForm();
                }}
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2.5 rounded-2xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
              >
                  <Plus size={20} />
                  <span>
                    {activeSubTab === 'modules' ? 'Thêm học phần' : 
                    activeSubTab === 'majors' ? 'Thêm ngành học' : 'Thêm khối kiến thức'}
                  </span>
              </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-[24px] w-fit shadow-inner border border-slate-200/60">
        <button onClick={() => setActiveSubTab('majors')} className={`flex items-center space-x-2 px-5 py-2.5 rounded-[18px] text-xs font-bold transition-all ${activeSubTab === 'majors' ? 'bg-white text-blue-600 shadow-md border border-slate-100' : 'text-slate-500 hover:text-slate-700'}`}>
          <Award size={14} />
          <span>{t('majorManagement')}</span>
        </button>
        <button onClick={() => setActiveSubTab('modules')} className={`flex items-center space-x-2 px-5 py-2.5 rounded-[18px] text-xs font-bold transition-all ${activeSubTab === 'modules' ? 'bg-white text-blue-600 shadow-md border border-slate-100' : 'text-slate-500 hover:text-slate-700'}`}>
          <Layers size={14} />
          <span>{t('courseManagement')}</span>
        </button>
        <button onClick={() => setActiveSubTab('blocks')} className={`flex items-center space-x-2 px-5 py-2.5 rounded-[18px] text-xs font-bold transition-all ${activeSubTab === 'blocks' ? 'bg-white text-blue-600 shadow-md border border-slate-100' : 'text-slate-500 hover:text-slate-700'}`}>
          <LayoutDashboard size={14} />
          <span>{t('knowledgeBlocks')}</span>
        </button>
      </div>

      {activeSubTab === 'majors' && (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden animate-in fade-in duration-300">
           <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Tìm theo mã ngành, tên ngành..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-[20px] text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition-all font-medium" />
              </div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">
                Tổng số: <span className="text-blue-600">{filteredMajors.length}</span> ngành đào tạo
              </div>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-[2px] font-black">
                    <th className="px-6 py-5">Mã ngành</th>
                    <th className="px-6 py-5">Tên ngành học</th>
                    <th className="px-6 py-5 text-center">Tổng tín chỉ</th>
                    {isAdmin && <th className="px-6 py-5 text-right">Hành động</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredMajors.map(major => (
                    <tr key={major.id} className="group hover:bg-slate-50/80 transition-all cursor-default">
                      <td className="px-6 py-4">
                        <span className="text-xs font-black text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">{major.code}</span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800 text-sm">{major.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black line-clamp-1 max-w-xs">{major.description}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">{major.totalCredits} TC</span>
                      </td>
                      {isAdmin && (
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end space-x-1">
                            <button onClick={() => openEditMajorForm(major)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Edit2 size={18} /></button>
                            <button onClick={() => { setMajorToDelete(major); setIsMajorDeleteModalOpen(true); }} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>
      )}

      {activeSubTab === 'modules' && (
        <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden animate-in fade-in duration-300">
           <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Tìm theo mã học phần, tên học phần..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-[20px] text-sm focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition-all font-medium" />
              </div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">
                Tổng số: <span className="text-blue-600">{filteredCourses.length}</span> học phần
              </div>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-[2px] font-black">
                    <th className="px-6 py-5">Mã học phần</th>
                    <th className="px-6 py-5">Tên học phần</th>
                    <th className="px-6 py-5 text-center">Tín chỉ</th>
                    <th className="px-6 py-5">Loại</th>
                    <th className="px-6 py-5 text-right">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCourses.map(course => (
                    <tr key={course.id} className="group hover:bg-slate-50/80 transition-all cursor-default">
                      <td className="px-6 py-4">
                        <span className="text-xs font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100">{course.code}</span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800 text-sm">{course.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black">{course.department}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-black text-slate-700">{course.credits}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-wider border ${course.type === 'mandatory' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                          {course.type === 'mandatory' ? 'Bắt buộc' : 'Tự chọn'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-1">
                          {isAdmin && (
                            <>
                              <button onClick={() => openEditCourseForm(course)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"><Edit2 size={18} /></button>
                              <button onClick={() => { setCourseToDelete(course); setIsDeleteModalOpen(true); }} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"><Trash2 size={18} /></button>
                            </>
                          )}
                          <button onClick={() => setSelectedCourse(course)} className="ml-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-900 hover:text-white transition-all shadow-sm">Chi tiết</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
           </div>
        </div>
      )}

      {activeSubTab === 'blocks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom-8 duration-500">
          {blocks.map(block => {
            const blockCourses = courses.filter(c => c.blockId === block.id);
            const blockCredits = blockCourses.reduce((sum, c) => sum + c.credits, 0);
            return (
              <div key={block.id} className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden flex flex-col h-[550px] hover:shadow-xl hover:shadow-blue-500/5 transition-all group/card">
                <div className={`p-8 bg-gradient-to-br ${block.type === 'basic' ? 'from-blue-600 to-indigo-700' : 'from-slate-800 to-slate-900'} text-white relative`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                      {block.type === 'basic' ? <Book size={24} /> : <GraduationCap size={24} />}
                    </div>
                    {isAdmin && (
                      <div className="flex space-x-1.5">
                        <button onClick={() => openAddCourseForm(block.id)} className="flex items-center space-x-1.5 px-3 py-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-xl text-white transition-all text-[10px] font-black uppercase tracking-wider shadow-lg"><Plus size={14} /><span className="hidden sm:inline">Học phần</span></button>
                        <button onClick={() => openEditBlockForm(block)} className="p-2 bg-white/10 hover:bg-white/30 backdrop-blur-md rounded-xl text-white transition-all"><Edit2 size={16} /></button>
                        <button onClick={() => { setBlockToDelete(block); setIsBlockDeleteModalOpen(true); }} className="p-2 bg-rose-500/20 hover:bg-rose-500/40 backdrop-blur-md rounded-xl text-white transition-all"><Trash2 size={16} /></button>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-black tracking-tight">{block.name[lang]}</h3>
                  <div className="mt-6 flex items-end justify-between">
                    <div>
                      <p className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest">Tổng tín chỉ</p>
                      <p className="text-3xl font-black">{blockCredits}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest">Mã khối</p>
                      <p className="text-xl font-black text-amber-400">{block.code}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar bg-slate-50/50">
                  {blockCourses.map(course => (
                    <div key={course.id} className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-sm transition-all group/item">
                       <div className="flex items-center space-x-3">
                          <span className="w-10 h-10 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-center text-[10px] font-black text-blue-600">{course.credits}</span>
                          <div>
                             <p className="text-sm font-bold text-slate-800 line-clamp-1">{course.name}</p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{course.code}</p>
                          </div>
                       </div>
                       <div className="flex items-center space-x-1">
                          <div className="hidden group-hover/item:flex items-center space-x-1 animate-in fade-in slide-in-from-right-2 duration-200">
                             {isAdmin && (
                               <>
                                 <button onClick={() => openEditCourseForm(course)} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit2 size={14} /></button>
                                 <button onClick={() => { setCourseToDelete(course); setIsDeleteModalOpen(true); }} className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"><Trash2 size={14} /></button>
                               </>
                             )}
                          </div>
                          <button onClick={() => setSelectedCourse(course)} className="p-2 text-slate-300 hover:text-blue-600 transition-colors"><ChevronRight size={18} /></button>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODALS (Only Admin Can trigger most, but we keep them here for completeness) */}
      <SimpleModal 
        isOpen={isMajorFormOpen} onClose={() => setIsMajorFormOpen(false)} 
        title={majorFormMode === 'add' ? 'Thêm ngành học mới' : 'Sửa ngành học'} 
        onConfirm={handleSaveMajor} confirmText="Lưu thông tin" icon={<Award size={20} />}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mã ngành *</label>
              <input type="text" value={majorFormData.code} onChange={e => setMajorFormData({...majorFormData, code: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-blue-600" placeholder="VD: 7480101" />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Số tín chỉ *</label>
              <input type="number" value={majorFormData.totalCredits} onChange={e => setMajorFormData({...majorFormData, totalCredits: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tên ngành học *</label>
            <input type="text" value={majorFormData.name} onChange={e => setMajorFormData({...majorFormData, name: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" placeholder="VD: Khoa học dữ liệu" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mô tả ngắn</label>
            <textarea value={majorFormData.description} onChange={e => setMajorFormData({...majorFormData, description: e.target.value})} rows={3} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none text-sm font-medium" />
          </div>
        </div>
      </SimpleModal>

      <SimpleModal 
        isOpen={isMajorDeleteModalOpen} onClose={() => setIsMajorDeleteModalOpen(false)} 
        title="Xóa ngành học" onConfirm={executeDeleteMajor}
        confirmText="Xác nhận xóa" confirmColor="bg-rose-600" icon={<AlertTriangle size={20} className="text-rose-600" />}
      >
        <p className="text-slate-600 leading-relaxed">Bạn có chắc chắn muốn xóa ngành học <span className="font-bold text-slate-800">{majorToDelete?.name}</span>? Thao tác này sẽ gỡ bỏ ngành học khỏi hệ thống.</p>
      </SimpleModal>

      <SimpleModal 
        isOpen={isCourseFormOpen} onClose={() => setIsCourseFormOpen(false)} 
        title={courseFormMode === 'add' ? 'Thêm học phần mới' : 'Chỉnh sửa học phần'}
        onConfirm={handleSaveCourse} confirmText="Lưu thông tin" icon={<Settings2 size={20} />}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mã học phần *</label>
              <input type="text" value={courseFormData.code} onChange={e => setCourseFormData({...courseFormData, code: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold uppercase text-blue-600" />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Số tín chỉ *</label>
              <input type="number" value={courseFormData.credits} onChange={e => setCourseFormData({...courseFormData, credits: Number(e.target.value)})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tên học phần *</label>
            <input type="text" value={courseFormData.name} onChange={e => setCourseFormData({...courseFormData, name: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Khối kiến thức</label>
            <select value={courseFormData.blockId} onChange={e => setCourseFormData({...courseFormData, blockId: e.target.value})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-slate-700">
              {blocks.map(b => <option key={b.id} value={b.id}>{b.name[lang]} ({b.code})</option>)}
            </select>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal 
        isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} 
        title="Xác nhận xóa học phần" onConfirm={() => { setCourses(courses.filter(c => c.id !== courseToDelete?.id)); setIsDeleteModalOpen(false); }}
        confirmText="Xác nhận xóa" confirmColor="bg-rose-600" icon={<AlertTriangle size={20} className="text-rose-600" />}
      >
        <p className="text-slate-600">Bạn có chắc chắn muốn xóa học phần <span className="font-bold text-slate-800">{courseToDelete?.name}</span>?</p>
      </SimpleModal>

      <SimpleModal 
        isOpen={isBlockFormOpen} onClose={() => setIsBlockFormOpen(false)} 
        title={blockFormMode === 'add' ? 'Thêm khối kiến thức' : 'Chỉnh sửa khối kiến thức'}
        onConfirm={handleSaveBlock} confirmText="Lưu khối" icon={<LayoutDashboard size={20} />}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tên khối (VN) *</label>
            <input type="text" value={blockFormData.name?.vi} onChange={e => setBlockFormData({...blockFormData, name: { ...blockFormData.name!, vi: e.target.value }})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mã khối *</label>
              <input type="text" value={blockFormData.code} onChange={e => setBlockFormData({...blockFormData, code: e.target.value})} placeholder="VD: A1, D1..." className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold uppercase" />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Loại khối</label>
              <select value={blockFormData.type} onChange={e => setBlockFormData({...blockFormData, type: e.target.value as any})} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold">
                <option value="basic">Kiến thức cơ bản</option>
                <option value="specialized">Kiến thức chuyên ngành</option>
              </select>
            </div>
          </div>
        </div>
      </SimpleModal>

      <SimpleModal 
        isOpen={isBlockDeleteModalOpen} onClose={() => setIsBlockDeleteModalOpen(false)} 
        title="Xóa khối kiến thức" onConfirm={handleDeleteBlock}
        confirmText="Xác nhận xóa" confirmColor="bg-rose-600" icon={<AlertTriangle size={20} className="text-rose-600" />}
      >
        <p className="text-slate-600">Bạn có chắc chắn muốn xóa khối kiến thức <span className="font-bold text-slate-800">{blockToDelete?.name[lang]}</span>?</p>
      </SimpleModal>

      {/* Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="relative p-8 border-b border-slate-100 flex items-start justify-between">
                <div className="flex space-x-4">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner"><Book size={24} /></div>
                    <div>
                        <h3 className="text-xl font-black text-slate-800 tracking-tight">{selectedCourse.name}</h3>
                        <p className="text-blue-600 font-bold text-sm">{selectedCourse.code}</p>
                    </div>
                </div>
                <button onClick={() => setSelectedCourse(null)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"><X size={20} /></button>
            </div>
            <div className="p-8 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-2xl"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Số tín chỉ</p><p className="text-sm font-bold text-slate-700">{selectedCourse.credits}</p></div>
                    <div className="bg-slate-50 p-3 rounded-2xl"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Loại</p><p className="text-sm font-bold text-slate-700">{selectedCourse.type === 'mandatory' ? 'Bắt buộc' : 'Tự chọn'}</p></div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Mô tả học phần</p>
                    <p className="text-sm text-slate-600 leading-relaxed">{selectedCourse.description}</p>
                </div>
            </div>
            <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-end"><button onClick={() => setSelectedCourse(null)} className="px-8 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm">Đóng</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Curriculum;
