import React, { useState } from 'react';
import { 
  UserCheck, 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  Users, 
  FileCheck, 
  Activity, 
  Lock, 
  ShieldAlert, 
  Edit3, 
  Eye,
  Sliders,
  Server
} from 'lucide-react';
import { CopyrightWork, SystemAuditLog, UserRole } from '../../types';

interface AdminPanelProps {
  userRole: UserRole;
  works: CopyrightWork[];
  auditLogs: SystemAuditLog[];
  onApproveWork: (id: string) => void;
  onRejectWork: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  userRole,
  works,
  auditLogs,
  onApproveWork,
  onRejectWork,
}) => {
  const [activeTab, setActiveTab] = useState<'approvals' | 'users' | 'audit' | 'roles'>('approvals');

  const pendingQueue = works.filter((w) => w.status === 'Pending' || w.status === 'Verified');

  return (
    <div className="space-y-8">
      {/* Streamlined Admin Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Quản Trị Hệ Thống LegalTech</h1>
            <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
              {userRole}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Duyệt chứng nhận bản quyền, giám sát nhật ký truy cập và ma trận phân quyền.
          </p>
        </div>

        <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveTab('approvals')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'approvals' ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Chờ Duyệt ({pendingQueue.length})
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'audit' ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Audit Logs
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === 'roles' ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Phân Quyền
          </button>
        </div>
      </div>

      {/* APPROVALS QUEUE */}
      {activeTab === 'approvals' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-blue-600" />
            <span>Hàng Chờ Duyệt Bằng Chứng Nhận Bản Quyền Tác Phẩm</span>
          </h2>

          <div className="space-y-4">
            {pendingQueue.map((work) => (
              <div
                key={work.id}
                className="p-5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-4 flex items-center space-x-3">
                  <img src={work.imageUrl} alt={work.title} className="w-16 h-16 rounded-xl object-cover border border-slate-300 dark:border-slate-600" />
                  <div>
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{work.title}</p>
                    <p className="text-xs text-slate-500">Tác giả: {work.ownerName} ({work.ownerEmail})</p>
                    <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400 font-bold">{work.id}</span>
                  </div>
                </div>

                <div className="md:col-span-5 text-xs space-y-1 font-mono bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex justify-between">
                    <span className="text-slate-500">SHA-256:</span>
                    <span className="text-amber-600 font-bold truncate max-w-[180px]">{work.sha256}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">License:</span>
                    <span className="text-blue-600 font-bold">{work.licenseType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Digital Sig:</span>
                    <span className="text-slate-400 truncate max-w-[180px]">{work.digitalSignature}</span>
                  </div>
                </div>

                <div className="md:col-span-3 flex items-center justify-end space-x-2">
                  <button
                    onClick={() => onApproveWork(work.id)}
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow-sm transition flex items-center space-x-1"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Phê Duyệt</span>
                  </button>

                  <button
                    onClick={() => onRejectWork(work.id)}
                    className="px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold shadow-sm transition flex items-center space-x-1"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Từ Chối</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Activity className="w-5 h-5 text-purple-600" />
            <span>Nhật Ký An Ninh & Thao Tác Hệ Thống (Audit Trail)</span>
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold uppercase text-[10px]">
                <tr>
                  <th className="p-3 rounded-l-lg">Log ID</th>
                  <th className="p-3">Thời Gian</th>
                  <th className="p-3">Người Dùng / Vai Trò</th>
                  <th className="p-3">Hành Động</th>
                  <th className="p-3">Đối Tượng</th>
                  <th className="p-3">Địa Chỉ IP</th>
                  <th className="p-3 rounded-r-lg">Trạng Thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="p-3 font-mono font-bold text-amber-600">{log.id}</td>
                    <td className="p-3">{new Date(log.timestamp).toLocaleString('vi-VN')}</td>
                    <td className="p-3 font-bold">{log.user} ({log.role})</td>
                    <td className="p-3 text-blue-600 font-semibold">{log.action}</td>
                    <td className="p-3 font-mono">{log.target}</td>
                    <td className="p-3 font-mono text-slate-400">{log.ipAddress}</td>
                    <td className="p-3">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[10px]">
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ROLES & PERMISSIONS */}
      {activeTab === 'roles' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-amber-500" />
            <span>Ma Trận Phân Quyền Vai Trò System Roles</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { role: 'Super Admin', desc: 'Toàn quyền cấu hình hệ thống, quản lý tài khoản, duyệt bản quyền, quản lý khóa API' },
              { role: 'Legal Manager', desc: 'Chuyên viên pháp lý cao cấp, thẩm định hồ sơ khiếu nại DMCA, phát hành thư Cease & Desist' },
              { role: 'Copyright Specialist', desc: 'Chuyên viên thẩm định mã băm, kiểm tra dấu vân tay pHash và duyệt cấp chứng nhận' },
              { role: 'Reviewer', desc: 'Duyệt nội dung hình ảnh, kiểm tra vi phạm tiêu chuẩn cộng đồng' },
              { role: 'Moderator', desc: 'Kiểm duyệt báo cáo vi phạm người dùng' },
              { role: 'Support / Finance', desc: 'Hỗ trợ khách hàng, đối soát giao dịch lệ phí đăng ký bản quyền' },
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl space-y-2">
                <span className="bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-bold text-xs px-2.5 py-1 rounded-md border border-blue-200">
                  {item.role}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
