
import React, { useState } from 'react';
import { Plus, Search, ChevronRight, ChevronDown, Building2, School, GraduationCap, LayoutGrid, Network, Edit2, Trash2, X, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { translations } from '../constants';
import { Language, OrgNode } from '../types';

interface OrgStructureProps {
  lang: Language;
  orgData: OrgNode;
  setOrgData: React.Dispatch<React.SetStateAction<OrgNode>>;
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

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, onConfirm, confirmText, confirmColor = 'bg-blue-600', icon }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            {icon && <div className="text-slate-500">{icon}</div>}
            <h3 className="font-bold text-slate-800">{title}</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">{children}</div>
        <div className="flex items-center justify-end p-4 space-x-3 bg-slate-50 border-t border-slate-100">
          <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">
            Hủy
          </button>
          <button 
            onClick={onConfirm} 
            className={`px-4 py-2 text-sm font-bold text-white rounded-xl shadow-lg transition-all hover:opacity-90 ${confirmColor}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

const OrgStructure: React.FC<OrgStructureProps> = ({ lang, orgData, setOrgData }) => {
  const [viewMode, setViewMode] = useState<'tree' | 'table'>('tree');
  
  // State for Add/Edit Form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNode, setEditingNode] = useState<{ parentId: string | null, node: OrgNode | null, mode: 'add' | 'edit' } | null>(null);
  const [formData, setFormData] = useState({ vi: '', en: '', code: '', head: '', type: 'department' as any });

  // State for Confirmation Dialogs
  const [confirmAction, setConfirmAction] = useState<{ type: 'save' | 'delete', data: any } | null>(null);

  const t = (key: string) => translations[key]?.[lang] || key;

  // Tree helper: Find and modify node
  const recursiveUpdate = (node: OrgNode, targetId: string, action: 'edit' | 'add' | 'delete', payload?: any): OrgNode | null => {
    // Action: Edit this node
    if (action === 'edit' && node.id === targetId) {
      return { ...node, ...payload };
    }

    // Action: Add child to this node
    if (action === 'add' && node.id === targetId) {
      const newNode: OrgNode = {
        id: Date.now().toString(),
        name: { vi: payload.vi, en: payload.en },
        code: payload.code,
        head: payload.head,
        type: payload.type,
        children: []
      };
      return { ...node, children: [...(node.children || []), newNode] };
    }

    // Traverse children
    if (node.children) {
      const updatedChildren = node.children
        .map(child => {
          if (action === 'delete' && child.id === targetId) return null;
          return recursiveUpdate(child, targetId, action, payload);
        })
        .filter(Boolean) as OrgNode[];
      
      return { ...node, children: updatedChildren };
    }

    return node;
  };

  const handleOpenAdd = (parentId: string, type: 'school' | 'department') => {
    setFormData({ vi: '', en: '', code: '', head: '', type });
    setEditingNode({ parentId, node: null, mode: 'add' });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (parentId: string | null, node: OrgNode) => {
    setFormData({ vi: node.name.vi, en: node.name.en, code: node.code, head: node.head || '', type: node.type });
    setEditingNode({ parentId, node, mode: 'edit' });
    setIsFormOpen(true);
  };

  const handleSaveClick = () => {
    if (!formData.vi || !formData.en || !formData.code) {
        alert(lang === 'vi' ? 'Vui lòng nhập đầy đủ thông tin bắt buộc!' : 'Please fill in all required fields!');
        return;
    }
    setConfirmAction({ type: 'save', data: formData });
  };

  const executeSave = () => {
    if (!editingNode || !confirmAction) return;

    let newData: OrgNode | null = null;
    if (editingNode.mode === 'edit' && editingNode.node) {
      newData = recursiveUpdate(orgData, editingNode.node.id, 'edit', {
        name: { vi: formData.vi, en: formData.en },
        code: formData.code,
        head: formData.head
      });
    } else if (editingNode.mode === 'add' && editingNode.parentId) {
      newData = recursiveUpdate(orgData, editingNode.parentId, 'add', formData);
    }

    if (newData) setOrgData(newData);
    setIsFormOpen(false);
    setEditingNode(null);
    setConfirmAction(null);
  };

  const handleOpenDelete = (nodeId: string) => {
    setConfirmAction({ type: 'delete', data: { nodeId } });
  };

  const executeDelete = () => {
    if (!confirmAction) return;
    const newData = recursiveUpdate(orgData, confirmAction.data.nodeId, 'delete');
    if (newData) setOrgData(newData);
    setConfirmAction(null);
  };

  const TreeNode: React.FC<{ node: OrgNode; parentId: string | null; level: number }> = ({ node, parentId, level }) => {
    const [isOpen, setIsOpen] = useState(level < 2);
    const hasChildren = node.children && node.children.length > 0;

    const getIcon = () => {
      switch (node.type) {
        case 'university': return <Building2 className="text-blue-600" size={20} />;
        case 'school': return <School className="text-indigo-600" size={18} />;
        case 'department': return <GraduationCap className="text-emerald-600" size={16} />;
        default: return <Building2 size={16} />;
      }
    };

    const nodeColors = {
        university: 'bg-blue-50 border-blue-100 hover:bg-blue-100/50',
        school: 'bg-indigo-50 border-indigo-100 hover:bg-indigo-100/50',
        department: 'bg-emerald-50 border-emerald-100 hover:bg-emerald-100/50'
    };

    return (
      <div className="select-none">
        <div 
          className={`flex items-center p-3 rounded-xl border transition-all hover:shadow-md mb-2 group ${nodeColors[node.type] || 'bg-slate-50 border-slate-100'}`}
          style={{ marginLeft: `${level * 24}px` }}
        >
          <div className="mr-3 text-slate-400 flex items-center justify-center w-6 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            {hasChildren ? (isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />) : null}
          </div>
          <div className="p-2 bg-white rounded-lg shadow-sm mr-3">{getIcon()}</div>
          <div className="flex-1 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            <div className="flex items-center">
              <h4 className="font-bold text-slate-800 text-sm md:text-base">{node.name[lang]}</h4>
              <span className="ml-3 px-2 py-0.5 bg-white border border-slate-200 text-slate-500 rounded text-[10px] font-black uppercase">{node.code}</span>
            </div>
            {node.head && <p className="text-xs text-slate-500 font-medium mt-0.5 flex items-center"><span className="w-1.5 h-1.5 rounded-full bg-slate-300 mr-2"></span>{node.head}</p>}
          </div>
          <div className="opacity-0 group-hover:opacity-100 flex space-x-1 transition-opacity">
            {node.type !== 'department' && (
              <button 
                onClick={(e) => { e.stopPropagation(); handleOpenAdd(node.id, node.type === 'university' ? 'school' : 'department'); }}
                className="p-1.5 bg-white text-emerald-600 rounded-lg border border-emerald-100 hover:bg-emerald-50 shadow-sm"
                title={lang === 'vi' ? 'Thêm cấp dưới' : 'Add Child'}
              >
                <Plus size={14} />
              </button>
            )}
            <button 
              onClick={(e) => { e.stopPropagation(); handleOpenEdit(parentId, node); }}
              className="p-1.5 bg-white text-blue-600 rounded-lg border border-blue-100 hover:bg-blue-50 shadow-sm"
              title={lang === 'vi' ? 'Chỉnh sửa' : 'Edit'}
            >
              <Edit2 size={14} />
            </button>
            {node.type !== 'university' && (
              <button 
                onClick={(e) => { e.stopPropagation(); handleOpenDelete(node.id); }}
                className="p-1.5 bg-white text-rose-600 rounded-lg border border-rose-100 hover:bg-rose-50 shadow-sm"
                title={lang === 'vi' ? 'Xóa' : 'Delete'}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
        {isOpen && hasChildren && (
          <div className="animate-in slide-in-from-top-2 duration-200">
            {node.children!.map((child) => (
              <TreeNode key={child.id} node={child} parentId={node.id} level={level + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t('orgStructure')}</h2>
          <p className="text-slate-500">Quản lý các khoa, trường và phòng ban của Đại học Phenikaa.</p>
        </div>
        <div className="flex space-x-2">
            <div className="bg-white border border-slate-200 p-1 rounded-xl flex shadow-sm">
                <button onClick={() => setViewMode('tree')} className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'tree' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
                    <Network size={14} />
                    <span>{t('treeView')}</span>
                </button>
                <button onClick={() => setViewMode('table')} className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'table' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
                    <LayoutGrid size={14} />
                    <span>{t('tableView')}</span>
                </button>
            </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[600px] flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder={t('search')} className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100">
             Cấu trúc thời gian thực
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          {viewMode === 'tree' ? (
            <div className="max-w-4xl mx-auto space-y-4">
              <TreeNode node={orgData} parentId={null} level={0} />
            </div>
          ) : (
            <div className="text-center p-20">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-4">
                    <LayoutGrid size={32} />
                </div>
                <p className="text-slate-400 italic">Dạng bảng đang được đồng bộ hóa với cấu trúc cây mới...</p>
            </div>
          )}
        </div>
      </div>

      <Modal 
        isOpen={isFormOpen} 
        onClose={() => { setIsFormOpen(false); setEditingNode(null); }} 
        title={editingNode?.mode === 'add' ? `Thêm ${formData.type === 'school' ? 'Trường' : 'Khoa/Phòng'}` : 'Chỉnh sửa thông tin'}
        onConfirm={handleSaveClick}
        confirmText="Lưu dữ liệu"
        icon={<Edit2 size={18} />}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tên (Tiếng Việt) *</label>
            <input 
                value={formData.vi} 
                onChange={e => setFormData({...formData, vi: e.target.value})} 
                placeholder="Nhập tên tiếng Việt..."
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium" 
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tên (Tiếng Anh) *</label>
            <input 
                value={formData.en} 
                onChange={e => setFormData({...formData, en: e.target.value})} 
                placeholder="Enter English name..."
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mã định danh *</label>
              <input 
                value={formData.code} 
                onChange={e => setFormData({...formData, code: e.target.value})} 
                placeholder="Ví dụ: SOE"
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-bold text-blue-600" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Người đứng đầu</label>
              <input 
                value={formData.head} 
                onChange={e => setFormData({...formData, head: e.target.value})} 
                placeholder="Họ và tên..."
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium" 
              />
            </div>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={confirmAction?.type === 'save'} 
        onClose={() => setConfirmAction(null)} 
        title="Xác nhận lưu"
        onConfirm={executeSave}
        confirmText="Đồng ý lưu"
        confirmColor="bg-emerald-600"
        icon={<CheckCircle2 size={18} className="text-emerald-500" />}
      >
        <div className="text-center">
            <p className="text-slate-600 font-medium">Bạn có chắc chắn muốn cập nhật thông tin này vào hệ thống không?</p>
            <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 text-left">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Nội dung thay đổi:</p>
                <p className="font-bold text-slate-800 mt-1">{formData.vi}</p>
                <p className="text-xs text-slate-500">{formData.code}</p>
            </div>
        </div>
      </Modal>

      <Modal 
        isOpen={confirmAction?.type === 'delete'} 
        onClose={() => setConfirmAction(null)} 
        title="Xác nhận xóa"
        onConfirm={executeDelete}
        confirmText="Xác nhận xóa"
        confirmColor="bg-rose-600"
        icon={<AlertTriangle size={18} className="text-rose-500" />}
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center shadow-inner">
            <AlertTriangle size={32} />
          </div>
          <div>
            <p className="text-slate-800 font-bold">Cảnh báo: Hành động không thể hoàn tác!</p>
            <p className="text-slate-500 text-sm mt-1">Xóa đơn vị này sẽ đồng thời xóa tất cả các dữ liệu và khoa/phòng ban trực thuộc bên trong. Bạn có chắc chắn muốn tiếp tục?</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default OrgStructure;
