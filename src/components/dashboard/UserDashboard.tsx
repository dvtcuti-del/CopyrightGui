import React from 'react';
import { 
  Award, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Download, 
  ShieldAlert, 
  TrendingUp, 
  FileText, 
  PlusCircle, 
  Eye,
  BarChart2,
  PieChart as PieChartIcon
} from 'lucide-react';
import { CopyrightWork, DmcaReport } from '../../types';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

interface UserDashboardProps {
  works: CopyrightWork[];
  dmcaReports: DmcaReport[];
  onNavigateToRegister: () => void;
  onSelectWork: (work: CopyrightWork) => void;
  onSubmitDmcaForWork: (work: CopyrightWork) => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({
  works,
  dmcaReports,
  onNavigateToRegister,
  onSelectWork,
  onSubmitDmcaForWork,
}) => {
  const totalWorks = works.length;
  const verifiedWorks = works.filter((w) => w.status === 'Verified').length;
  const pendingWorks = works.filter((w) => w.status === 'Pending').length;
  const rejectedWorks = works.filter((w) => w.status === 'Rejected').length;
  const totalDownloads = works.reduce((sum, w) => sum + w.downloadsCount, 0);

  // Chart Data
  const monthlyData = [
    { month: 'T1', count: 12 },
    { month: 'T2', count: 18 },
    { month: 'T3', count: 25 },
    { month: 'T4', count: 32 },
    { month: 'T5', count: 48 },
    { month: 'T6', count: 65 },
    { month: 'T7', count: 89 },
  ];

  const categoryData = [
    { name: 'Nhiếp ảnh', value: 45, color: '#2563eb' },
    { name: 'Digital Art', value: 30, color: '#10b981' },
    { name: 'Brand & Logo', value: 15, color: '#f59e0b' },
    { name: '3D Render', value: 10, color: '#8b5cf6' },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
            <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>Dashboard Quản Lý Bản Quyền Tác Giả</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tổng quan tài sản kỹ thuật số, chứng nhận bản quyền và tiến độ giải quyết vi phạm DMCA.
          </p>
        </div>

        <button
          onClick={onNavigateToRegister}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-md shadow-blue-600/30 transition transform active:scale-95 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Đăng ký Tác phẩm mới</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Tổng số Tác phẩm</span>
            <Award className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{totalWorks}</div>
          <p className="text-[10px] text-emerald-600 font-bold">+12% so với tháng trước</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Đã Xác minh</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{verifiedWorks}</div>
          <p className="text-[10px] text-slate-400">100% cấp chứng nhận PDF</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Đang Xem xét</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400">{pendingWorks}</div>
          <p className="text-[10px] text-slate-400">Xử lý trong 24h</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 shadow-sm">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Khiếu nại DMCA</span>
            <ShieldAlert className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400">{dmcaReports.length}</div>
          <p className="text-[10px] text-emerald-600 font-bold">100% Takedown thành công</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 shadow-sm col-span-2 lg:col-span-1">
          <div className="flex justify-between items-center text-slate-500 text-xs font-semibold">
            <span>Lượt Tải Bằng</span>
            <Download className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-purple-600 dark:text-purple-400">{totalDownloads}</div>
          <p className="text-[10px] text-slate-400">Đã xác thực QR Code</p>
        </div>
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Registration Trend Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <BarChart2 className="w-4 h-4 text-blue-600" />
              <span>Biểu Đồ Tăng Trưởng Đăng Ký Bản Quyền 2026</span>
            </h3>
            <span className="text-xs text-slate-400 font-semibold">Cập nhật thời gian thực</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Pie Chart */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <PieChartIcon className="w-4 h-4 text-emerald-500" />
              <span>Phân Bổ Danh Mục</span>
            </h3>
          </div>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={5} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            {categoryData.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                <span className="text-slate-600 dark:text-slate-300 font-medium">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Works Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Danh Sách Tác Phẩm Đã Đăng Ký Của Bạn
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-3 rounded-l-lg">Tác Phẩm</th>
                <th className="p-3">Copyright ID</th>
                <th className="p-3">Danh Mục</th>
                <th className="p-3">Giấy Phép</th>
                <th className="p-3">Trạng Thái</th>
                <th className="p-3 rounded-r-lg text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {works.map((work) => (
                <tr key={work.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                  <td className="p-3">
                    <div className="flex items-center space-x-3">
                      <img src={work.imageUrl} alt={work.title} className="w-10 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white line-clamp-1">{work.title}</p>
                        <p className="text-[10px] text-slate-400">SHA256: {work.sha256.substring(0, 16)}...</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 font-mono font-bold text-amber-600 dark:text-amber-400">{work.id}</td>
                  <td className="p-3">{work.category}</td>
                  <td className="p-3 font-semibold">{work.licenseType}</td>
                  <td className="p-3">
                    <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded text-[10px]">
                      {work.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => onSelectWork(work)}
                      className="px-2.5 py-1 bg-blue-600 text-white rounded font-bold text-[11px] hover:bg-blue-700 transition"
                    >
                      Bằng Chứng Nhận
                    </button>
                    <button
                      onClick={() => onSubmitDmcaForWork(work)}
                      className="px-2.5 py-1 bg-rose-600 text-white rounded font-bold text-[11px] hover:bg-rose-700 transition"
                    >
                      Khiếu Nại DMCA
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
