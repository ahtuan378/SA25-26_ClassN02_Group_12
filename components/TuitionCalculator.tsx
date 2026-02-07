
import React, { useState } from 'react';
import { Calculator, DollarSign, BrainCircuit, CreditCard, Receipt, FileText, Download, CheckCircle } from 'lucide-react';
import { getTuitionInsights } from '../services/geminiService';
import { translations } from '../constants';
import { Language, Role } from '../types';

const TuitionCalculator: React.FC<{ lang: Language, role: Role }> = ({ lang, role }) => {
  const [credits, setCredits] = useState(15);
  const [costPerCredit, setCostPerCredit] = useState(650000);
  const [studentCount, setStudentCount] = useState(120);
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const t = (key: string) => translations[key]?.[lang] || key;
  const isAdmin = role === Role.ADMIN;

  const totalPerStudent = credits * costPerCredit;
  const grandTotal = totalPerStudent * studentCount;

  const handleGetInsight = async () => {
    setLoading(true);
    const result = await getTuitionInsights(studentCount, credits, costPerCredit);
    setInsight(result);
    setLoading(false);
  };

  if (!isAdmin) {
    return (
      <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto pb-20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Học phí cá nhân</h2>
            <p className="text-slate-500">Chi tiết các khoản phí và tình trạng thanh toán học kỳ 2 (2023-2024).</p>
          </div>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-5 py-2.5 rounded-2xl font-bold text-sm shadow-xl shadow-blue-500/20 active:scale-95 transition-all">
             <Download size={18} />
             <span>Tải hóa đơn PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
                 <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                       <Receipt className="text-blue-600" size={24} />
                       <span className="font-bold text-slate-800">Phiếu báo thu tiền học phí</span>
                    </div>
                    <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black uppercase rounded-lg border border-amber-100">Chưa thanh toán</span>
                 </div>
                 <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-8">
                       <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mã sinh viên</p>
                          <p className="font-bold text-slate-800">21010342</p>
                       </div>
                       <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Họ và tên</p>
                          <p className="font-bold text-slate-800">Nguyễn Văn Sinh Viên</p>
                       </div>
                    </div>
                    
                    <div className="border-t border-slate-100 pt-6">
                       <table className="w-full text-left text-sm">
                          <thead>
                             <tr className="text-slate-400 text-[10px] font-black uppercase">
                                <th className="pb-4">Nội dung học phần</th>
                                <th className="pb-4 text-center">Số TC</th>
                                <th className="pb-4 text-right">Thành tiền</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                             <tr>
                                <td className="py-3 font-medium text-slate-700">Lập trình ứng dụng Web (CSE703064)</td>
                                <td className="py-3 text-center">3</td>
                                <td className="py-3 text-right font-bold">1,950,000đ</td>
                             </tr>
                             <tr>
                                <td className="py-3 font-medium text-slate-700">Cơ sở dữ liệu (CSE702011)</td>
                                <td className="py-3 text-center">3</td>
                                <td className="py-3 text-right font-bold">1,950,000đ</td>
                             </tr>
                             <tr>
                                <td className="py-3 font-medium text-slate-700">Kỹ thuật phần mềm (CSE703102)</td>
                                <td className="py-3 text-center">4</td>
                                <td className="py-3 text-right font-bold">2,600,000đ</td>
                             </tr>
                          </tbody>
                       </table>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-2xl flex flex-col space-y-2 border border-blue-100">
                        <div className="flex justify-between text-sm">
                           <span className="text-slate-600">Tổng cộng (10 tín chỉ):</span>
                           <span className="font-bold text-slate-800">6,500,000đ</span>
                        </div>
                        <div className="flex justify-between text-sm">
                           <span className="text-slate-600">Miễn giảm/Học bổng:</span>
                           <span className="font-bold text-emerald-600">-2,500,000đ</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-blue-200">
                           <span className="font-black text-blue-900 uppercase tracking-tight">Số tiền cần nộp:</span>
                           <span className="text-xl font-black text-blue-600">4,000,000đ</span>
                        </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="space-y-6">
              <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-2xl relative overflow-hidden">
                 <div className="absolute -right-8 -top-8 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl"></div>
                 <h3 className="text-lg font-bold flex items-center mb-4">
                    <CheckCircle className="mr-2 text-yellow-400" />
                    Thanh toán trực tuyến
                 </h3>
                 <p className="text-slate-400 text-sm mb-8">
                    Hỗ trợ thanh toán qua VNPay, MoMo, Thẻ nội địa và Chuyển khoản ngân hàng.
                 </p>
                 <button className="w-full py-4 bg-yellow-500 text-slate-900 rounded-2xl font-black hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/20">
                    Thanh toán ngay
                 </button>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                 <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 border-b border-slate-100 pb-2">Lịch sử giao dịch</h3>
                 <div className="space-y-4">
                    {[
                        { label: 'Học phí Kỳ 1', date: '10/01/2024', amount: '5,800,000đ', status: 'Hoàn tất' },
                        { label: 'Phí Bảo hiểm y tế', date: '05/12/2023', amount: '680,000đ', status: 'Hoàn tất' }
                    ].map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center group">
                            <div>
                               <p className="text-sm font-bold text-slate-700">{item.label}</p>
                               <p className="text-[10px] text-slate-400">{item.date}</p>
                            </div>
                            <div className="text-right">
                               <p className="text-sm font-black text-slate-800">{item.amount}</p>
                               <p className="text-[10px] text-emerald-600 font-bold">{item.status}</p>
                            </div>
                        </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t('tuition')}</h2>
          <p className="text-slate-500">Tính toán doanh thu dự kiến và hóa đơn sinh viên.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Avg Credits / Student</label>
              <input type="number" value={credits} onChange={(e) => setCredits(Number(e.target.value))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Cost Per Credit (VND)</label>
              <input type="number" value={costPerCredit} onChange={(e) => setCostPerCredit(Number(e.target.value))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-800" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Number of Students</label>
            <input type="number" value={studentCount} onChange={(e) => setStudentCount(Number(e.target.value))} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-800" />
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col space-y-4">
            <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Per Student Total</span>
                <span className="text-xl font-bold text-slate-800">{totalPerStudent.toLocaleString()} VND</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-blue-600 rounded-2xl text-white shadow-xl shadow-blue-500/20">
                <span className="font-bold">Estimated Group Revenue</span>
                <span className="text-2xl font-black">{grandTotal.toLocaleString()} VND</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col space-y-6">
          <div className="bg-slate-900 p-8 rounded-2xl text-white shadow-2xl relative overflow-hidden">
             <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
             <h3 className="text-lg font-bold flex items-center mb-4">
                <BrainCircuit className="mr-2 text-blue-400" />
                AI Financial Advisor
             </h3>
             <p className="text-slate-400 text-sm mb-6">
                Let Phenikaa's AI analyze your current tuition structure and provide strategic growth recommendations.
             </p>
             <button onClick={handleGetInsight} disabled={loading} className="w-full py-3 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center justify-center space-x-2">
                {loading ? 'Processing...' : 'Get Smart Insights'}
             </button>
             {insight && (
                <div className="mt-6 p-4 bg-slate-800 rounded-xl border border-slate-700 text-sm leading-relaxed text-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
                    {insight}
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TuitionCalculator;
