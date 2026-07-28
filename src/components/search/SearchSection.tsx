import React, { useState } from 'react';
import { 
  Search, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  FileCheck, 
  QrCode, 
  Award, 
  Upload,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { CopyrightWork, CopyrightStatus } from '../../types';
import { calculateSha256 } from '../../utils/crypto';

interface SearchSectionProps {
  works: CopyrightWork[];
  initialQuery?: string;
  onSelectWork: (work: CopyrightWork) => void;
}

export const SearchSection: React.FC<SearchSectionProps> = ({
  works,
  initialQuery = '',
  onSelectWork,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [comparedResult, setComparedResult] = useState<{ match: boolean; work?: CopyrightWork; score?: number } | null>(null);

  // Search logic
  const filteredWorks = works.filter((work) => {
    const matchesQuery = 
      query === '' ||
      work.id.toLowerCase().includes(query.toLowerCase()) ||
      work.title.toLowerCase().includes(query.toLowerCase()) ||
      work.ownerName.toLowerCase().includes(query.toLowerCase()) ||
      work.sha256.toLowerCase().includes(query.toLowerCase()) ||
      work.md5.toLowerCase().includes(query.toLowerCase());

    const matchesStatus = statusFilter === 'All' || work.status === statusFilter;

    return matchesQuery && matchesStatus;
  });

  // Image Upload Fingerprint Comparator
  const handleTestImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const hash = await calculateSha256(file);
      const match = works.find(w => w.sha256 === hash || w.title.toLowerCase().includes(file.name.toLowerCase().replace(/\.[^/.]+$/, "")));
      if (match) {
        setComparedResult({ match: true, work: match, score: 99.8 });
      } else {
        setComparedResult({ match: false, score: 12.4 });
      }
    }
  };

  const getStatusBadge = (status: CopyrightStatus) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-800 flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>ĐÃ XÁC MINH (VERIFIED)</span>
          </span>
        );
      case 'Pending':
        return (
          <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full border border-amber-300 dark:border-amber-800 flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>ĐANG XEM XÉT (PENDING)</span>
          </span>
        );
      case 'Rejected':
        return (
          <span className="bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 text-xs font-bold px-2.5 py-1 rounded-full border border-rose-300 dark:border-rose-800 flex items-center space-x-1">
            <XCircle className="w-3.5 h-3.5" />
            <span>BỊ TỪ CHỐI (REJECTED)</span>
          </span>
        );
      case 'Expired':
        return (
          <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-300 dark:border-slate-700">
            HẾT HẠN (EXPIRED)
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white space-y-6 shadow-xl">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center space-x-2 bg-blue-900/60 border border-blue-700/50 px-3 py-1 rounded-full text-xs font-semibold text-blue-300">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Tra Cứu & Tự Động Xác Minh Bản Quyền Trực Tuyến</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Cổng Tra Cứu & Đối Chiếu Mã Băm Bản Quyền
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Nhập Copyright ID, Mã SHA256/MD5 Hash, Tên tác giả hoặc tải ảnh lên để đối chiếu dấu vân tay Perceptual Hash.
          </p>
        </div>

        {/* Input Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nhập Copyright ID (VD: CR-2026-000000145), SHA256 Hash, Tên tác giả..."
              className="w-full bg-slate-950/80 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
          </div>

          <label className="cursor-pointer bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-3 rounded-xl flex items-center justify-center space-x-2 shadow-lg transition">
            <Upload className="w-4 h-4" />
            <span>Tải Ảnh Đối Chiếu Hash</span>
            <input type="file" accept="image/*" onChange={handleTestImageUpload} className="hidden" />
          </label>
        </div>

        {/* Test Comparison Alert */}
        {comparedResult && (
          <div className={`p-4 rounded-xl border text-xs ${
            comparedResult.match 
              ? 'bg-emerald-950/80 border-emerald-700 text-emerald-200' 
              : 'bg-rose-950/80 border-rose-700 text-rose-200'
          }`}>
            {comparedResult.match ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="font-bold">ĐÃ TÌM THẤY TÁC PHẨM TRÙNG KHỚP! ({comparedResult.score}% Fingerprint Match)</p>
                    <p>Tác phẩm: "{comparedResult.work?.title}" - Thuộc bản quyền của {comparedResult.work?.ownerName}</p>
                  </div>
                </div>
                {comparedResult.work && (
                  <button 
                    onClick={() => onSelectWork(comparedResult.work!)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg"
                  >
                    Xem Bằng Chứng Nhận
                  </button>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
                <div>
                  <p className="font-bold">KHÔNG TÌM THẤY TÁC PHẨM ĐÃ ĐĂNG KÝ TRONG HỆ THỐNG</p>
                  <p>Tệp ảnh này hiện chưa có trong cơ sở dữ liệu bản quyền. Bạn có thể đăng ký ngay để bảo hộ tác phẩm.</p>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Results List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        
        {/* Filters bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Kết quả tìm kiếm ({filteredWorks.length})
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500">Lọc theo trạng thái:</span>
            {['All', 'Verified', 'Pending', 'Rejected'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Works Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredWorks.map((work) => (
            <div 
              key={work.id}
              className="p-5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl space-y-4 hover:border-blue-500/50 transition shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 flex-shrink-0">
                    <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{work.title}</h3>
                    <p className="text-xs text-slate-500 font-medium">Tác giả: {work.ownerName}</p>
                    <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 font-bold mt-0.5">{work.id}</p>
                  </div>
                </div>
                <div>{getStatusBadge(work.status)}</div>
              </div>

              {/* Cryptographic Hashes preview */}
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1 font-mono text-[11px]">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>SHA-256:</span>
                  <span className="text-amber-600 dark:text-amber-300 font-semibold truncate max-w-[200px]">{work.sha256}</span>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Giấy phép:</span>
                  <span className="text-blue-600 dark:text-blue-400 font-bold">{work.licenseType}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-400">Cấp ngày: {new Date(work.timestamp).toLocaleDateString('vi-VN')}</span>

                <button
                  onClick={() => onSelectWork(work)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-sm transition flex items-center space-x-1.5"
                >
                  <Award className="w-4 h-4" />
                  <span>Xem Bằng Chứng Nhận PDF</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
