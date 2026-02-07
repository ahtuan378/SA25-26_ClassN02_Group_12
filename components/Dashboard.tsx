
import React from 'react';
import { TrendingUp, Users, BookOpen, CreditCard, Award, GraduationCap, CheckCircle } from 'lucide-react';
import { translations } from '../constants';
import { Language, Role } from '../types';

const StatCard = ({ title, value, icon, color, trend, trendLabel }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold mt-1 text-slate-800">{value}</h3>
      <div className={`mt-2 flex items-center text-xs font-bold ${trend > 0 ? 'text-emerald-500' : 'text-blue-500'}`}>
        {trendLabel || `+${trend}% compared to last month`}
      </div>
    </div>
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
      {icon}
    </div>
  </div>
);

const Dashboard: React.FC<{ lang: Language, role: Role }> = ({ lang, role }) => {
  const t = (key: string) => translations[key]?.[lang] || key;
  const isAdmin = role === Role.ADMIN;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {isAdmin ? t('welcome') : `Chào mừng quay trở lại, Sinh viên!`}
          </h2>
          <p className="text-slate-500">
            {isAdmin ? "Dưới đây là tổng quan tình hình đào tạo hôm nay." : "Cùng xem lại tiến độ học tập và các thông báo mới nhất."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isAdmin ? (
          <>
            <StatCard title={t('totalStudents')} value="12,450" icon={<Users size={24} />} color="bg-blue-500" trend={12} />
            <StatCard title={t('totalCourses')} value="842" icon={<BookOpen size={24} />} color="bg-purple-500" trend={5} />
            <StatCard title={t('revenue')} value="15.2B VND" icon={<CreditCard size={24} />} color="bg-emerald-500" trend={-2} />
            <StatCard title={t('activePrograms')} value="45" icon={<TrendingUp size={24} />} color="bg-orange-500" trend={18} />
          </>
        ) : (
          <>
            <StatCard title="Tín chỉ tích lũy" value="84 / 135" icon={<CheckCircle size={24} />} color="bg-blue-500" trendLabel="Hoàn thành 62%" />
            <StatCard title="GPA hiện tại" value="3.56" icon={<Award size={24} />} color="bg-yellow-500" trendLabel="Xếp loại: Giỏi" />
            <StatCard title="Học phí còn nợ" value="2,450,000 VND" icon={<CreditCard size={24} />} color="bg-rose-500" trendLabel="Hạn nộp: 15/05/2024" />
            <StatCard title="Học kỳ hiện tại" value="Kỳ 6" icon={<GraduationCap size={24} />} color="bg-emerald-500" trendLabel="Niên khóa 2021-2025" />
          </>
        )}
      </div>

      <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">
            {isAdmin ? "Hoạt động gần đây" : "Thông báo từ Nhà trường"}
          </h3>
          <div className="space-y-6">
            {(isAdmin ? [1, 2, 3, 4, 5] : [1, 2, 3]).map(i => (
              <div key={i} className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-slate-500 ${isAdmin ? 'bg-slate-100' : 'bg-blue-50 text-blue-600'}`}>
                  {isAdmin ? <Users size={18} /> : <BookOpen size={18} />}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {isAdmin ? "New Student Registered" : `Thông báo đăng ký học tập học kỳ mới`}
                  </p>
                  <p className="text-xs text-slate-500">{i * 2} hours ago</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
            {isAdmin ? "Xem tất cả thông báo" : "Xem thêm thông báo"}
          </button>
        </div>

        {!isAdmin && (
          <div className="bg-blue-900 p-8 rounded-[32px] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
             <h3 className="text-xl font-bold flex items-center mb-4 italic">Góc Sinh Viên</h3>
             <p className="text-blue-100/70 text-sm mb-6 leading-relaxed">
                Đừng quên hoàn thành khảo sát chất lượng giảng dạy và đăng ký học phần đúng hạn bạn nhé!
             </p>
             <div className="space-y-3">
                <button className="w-full py-3 bg-white text-blue-900 rounded-xl font-bold hover:bg-blue-50 transition-all text-sm">Khảo sát giảng dạy</button>
                <button className="w-full py-3 bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-600 transition-all text-sm">Đăng ký ngoại khóa</button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
