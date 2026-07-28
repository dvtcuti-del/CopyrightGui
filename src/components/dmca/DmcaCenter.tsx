import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Send, 
  CheckCircle, 
  Clock, 
  XCircle, 
  ExternalLink, 
  Share2, 
  PlusCircle, 
  Layers,
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import { DmcaReport, SocialPlatform, CopyrightWork } from '../../types';

interface DmcaCenterProps {
  dmcaReports: DmcaReport[];
  registeredWorks: CopyrightWork[];
  onSubmitNewReport: (newReport: DmcaReport) => void;
}

export const DmcaCenter: React.FC<DmcaCenterProps> = ({
  dmcaReports,
  registeredWorks,
  onSubmitNewReport,
}) => {
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [selectedWorkId, setSelectedWorkId] = useState<string>(registeredWorks[0]?.id || '');
  const [platform, setPlatform] = useState<SocialPlatform>('Facebook');
  const [infringingUrl, setInfringingUrl] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const work = registeredWorks.find((w) => w.id === selectedWorkId) || registeredWorks[0];
    
    const newReport: DmcaReport = {
      id: `DMCA-2026-0${Math.floor(100 + Math.random() * 900)}`,
      workId: work.id,
      workTitle: work.title,
      reporterName: work.ownerName,
      reporterEmail: work.ownerEmail,
      platform,
      infringingUrl,
      originalUrl: work.verificationUrl,
      infringementDescription: description,
      status: 'Submitted',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      timeline: [
        {
          status: 'Submitted',
          timestamp: new Date().toISOString(),
          note: `Đã gửi thông báo gỡ bỏ vi phạm tới bộ phận pháp lý của ${platform}.`,
        }
      ]
    };

    onSubmitNewReport(newReport);
    setShowSubmitModal(false);
    setInfringingUrl('');
    setDescription('');
    alert('Đã nộp đơn khiếu nại DMCA thành công!');
  };

  const getPlatformBadge = (plat: SocialPlatform) => {
    const colors: Record<SocialPlatform, string> = {
      Facebook: 'bg-blue-600 text-white',
      Instagram: 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white',
      Threads: 'bg-slate-900 text-white',
      Messenger: 'bg-blue-500 text-white',
      TikTok: 'bg-slate-950 text-white border border-slate-700',
      YouTube: 'bg-red-600 text-white',
      Pinterest: 'bg-rose-600 text-white',
      X: 'bg-slate-900 text-white',
      Reddit: 'bg-orange-600 text-white',
    };

    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${colors[plat]}`}>
        {plat}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* Streamlined DMCA Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Trung Tâm Xử Lý Khiếu Nại DMCA Takedown</h1>
            <span className="bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">
              Cross-Platform
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Gửi và theo dõi tiến độ gỡ bỏ vi phạm bản quyền trên Facebook, TikTok, YouTube, Threads, Instagram...
          </p>
        </div>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-sm transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Gửi Yêu Cầu Gỡ Bỏ DMCA Mới</span>
        </button>
      </div>

      {/* DMCA Reports Timeline List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Layers className="w-5 h-5 text-blue-600" />
          <span>Danh Sách Yêu Cầu Takedown Đang Xử Lý ({dmcaReports.length})</span>
        </h2>

        <div className="space-y-6">
          {dmcaReports.map((report) => (
            <div
              key={report.id}
              className="p-5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold text-rose-600 text-xs">{report.id}</span>
                  {getPlatformBadge(report.platform)}
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{report.workTitle}</h3>
                </div>

                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-300">
                  {report.status}
                </span>
              </div>

              {/* Urls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] uppercase text-rose-500 font-bold block">URL Vi phạm:</span>
                  <a href={report.infringingUrl} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold truncate block hover:underline">
                    {report.infringingUrl}
                  </a>
                </div>

                <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-[10px] uppercase text-emerald-500 font-bold block">URL Gốc Bảo hộ:</span>
                  <a href={report.originalUrl} target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 font-semibold truncate block hover:underline">
                    {report.originalUrl}
                  </a>
                </div>
              </div>

              {/* Timeline Progress */}
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase block mb-2">Tiến Độ Xử Lý Timeline:</span>
                <div className="space-y-2">
                  {report.timeline.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{item.status}: </span>
                        <span className="text-slate-600 dark:text-slate-400">{item.note} </span>
                        <span className="text-[10px] text-slate-400">({new Date(item.timestamp).toLocaleString('vi-VN')})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* SUBMIT DMCA MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
              <span>Gửi Đơn Khiếu Nại Gỡ Bỏ DMCA</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Chọn Tác Phẩm Bị Vi Phạm *</label>
                <select
                  value={selectedWorkId}
                  onChange={(e) => setSelectedWorkId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white font-bold"
                >
                  {registeredWorks.map((w) => (
                    <option key={w.id} value={w.id}>{w.id} - {w.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nền Tảng Mạng Xã Hội Vi Phạm *</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 text-slate-900 dark:text-white font-bold"
                >
                  <option value="Facebook">Facebook</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Threads">Threads</option>
                  <option value="Messenger">Messenger</option>
                  <option value="TikTok">TikTok</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Pinterest">Pinterest</option>
                  <option value="X">X (Twitter)</option>
                  <option value="Reddit">Reddit</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">URL Bài Viết Vi Phạm *</label>
                <input
                  type="url"
                  required
                  value={infringingUrl}
                  onChange={(e) => setInfringingUrl(e.target.value)}
                  placeholder="https://facebook.com/... hoặc https://tiktok.com/..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Mô Tả Vi Phạm Chi Tiết</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mô tả cụ thể hành vi sao chép hình ảnh không phép..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold rounded-lg"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg shadow-md"
                >
                  Gửi Đơn DMCA
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
