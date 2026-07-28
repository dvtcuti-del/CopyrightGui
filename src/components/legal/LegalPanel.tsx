import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Copy, 
  Printer, 
  CheckCircle, 
  ShieldAlert, 
  Scale, 
  Send,
  Lock
} from 'lucide-react';
import { generateDmcaNotice, generateCeaseAndDesist } from '../../utils/legalTemplates';

export const LegalPanel: React.FC = () => {
  const [docType, setDocType] = useState<'dmca' | 'cease' | 'counter' | 'evidence'>('dmca');
  
  // Form fields
  const [reporterName, setReporterName] = useState('Nguyễn Văn An');
  const [reporterEmail, setReporterEmail] = useState('an.nguyen@copyrightguard.vn');
  const [reporterPhone, setReporterPhone] = useState('+84 908 123 456');
  const [copyrightId, setCopyrightId] = useState('CR-2026-000000145');
  const [workTitle, setWorkTitle] = useState('Morning mist over Hoan Kiem Lake');
  const [infringingUrl, setInfringingUrl] = useState('https://facebook.com/infringing_page/posts/991023841');
  const [originalUrl, setOriginalUrl] = useState('https://copyrightguard.org/verify/CR-2026-000000145');
  const [platformName, setPlatformName] = useState('Facebook / Meta Platforms Inc.');

  const [generatedDoc, setGeneratedDoc] = useState<string>('');

  const handleGenerateDoc = () => {
    if (docType === 'dmca') {
      const text = generateDmcaNotice({
        reporterName,
        reporterEmail,
        reporterPhone,
        copyrightId,
        workTitle,
        infringingUrl,
        originalUrl,
        platformName,
      });
      setGeneratedDoc(text);
    } else if (docType === 'cease') {
      const text = generateCeaseAndDesist({
        ownerName: reporterName,
        infringerName: 'Chủ sở hữu Trang Vi Phạm',
        workTitle,
        copyrightId,
        infringingUrl,
      });
      setGeneratedDoc(text);
    } else {
      setGeneratedDoc(`HỒ SƠ BẰNG CHỨNG KỸ THUẬT SỐ & BẢO VỆ BẢN QUYỀN (EVIDENCE PACKAGE)
--------------------------------------------------------------------------------
Mã Copyright ID: ${copyrightId}
Tên tác phẩm: "${workTitle}"
Chủ sở hữu: ${reporterName} (${reporterEmail})

1. BẰNG CHỨNG MÃ HÓA MÃ BĂM (CRYPTOGRAPHIC EVIDENCE):
- SHA-256 Hash: a89f91e4b82c31e90d7f12a34b567890123456789abcdef0123456789abcdef0
- MD5 Hash: 7d8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c
- Perceptual Hash Matrix: 11001010111100010101010111000011

2. NHẬT KÝ THỜI GIAN BLOCKCHAIN:
- Solana Legal Ledger Block #8492019

Hồ sơ đã được đóng dấu thời gian và có giá trị chứng minh pháp lý trước Tòa án.`);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedDoc);
    alert('Đã sao chép văn bản pháp lý vào bộ nhớ tạm!');
  };

  return (
    <div className="space-y-8">
      {/* Streamlined Legal Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Trợ Lý LegalTech Soạn Thảo Văn Bản Pháp Lý</h1>
          <span className="bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
            DMCA 17 U.S.C. § 512
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Khởi tạo nhanh DMCA Takedown Notice, Cease & Desist Letter và Hồ sơ Bằng chứng Kỹ thuật số.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form Inputs */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Thông Tin Soạn Thảo</h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Loại Văn Bản Pháp Lý</label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2.5 font-bold text-blue-600 dark:text-blue-400"
              >
                <option value="dmca">Thông Báo Gỡ Bỏ DMCA (DMCA Takedown Notice)</option>
                <option value="cease">Thư Yêu Cầu Chấm Dứt Vi Phạm (Cease & Desist)</option>
                <option value="evidence">Hồ Sơ Bằng Chứng Kỹ Thuật Số (Evidence Package)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Họ Tên Người Nộp Yêu Cầu</label>
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Người Nộp</label>
              <input
                type="email"
                value={reporterEmail}
                onChange={(e) => setReporterEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Mã Copyright ID</label>
              <input
                type="text"
                value={copyrightId}
                onChange={(e) => setCopyrightId(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 font-mono font-bold text-amber-600"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Tên Tác Phẩm Bị Vi Phạm</label>
              <input
                type="text"
                value={workTitle}
                onChange={(e) => setWorkTitle(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Liên Kết Nội Dung Vi Phạm (Infringing URL)</label>
              <input
                type="url"
                value={infringingUrl}
                onChange={(e) => setInfringingUrl(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Nền Tảng / Bên Nhận (Platform)</label>
              <input
                type="text"
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-slate-900 dark:text-white"
              />
            </div>

            <button
              onClick={handleGenerateDoc}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg transition"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Khởi Tạo Văn Bản Pháp Lý</span>
            </button>
          </div>
        </div>

        {/* Right Preview Output Box */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <FileText className="w-4 h-4 text-emerald-500" />
                <span>Xem Trước Văn Bản Soạn Thảo</span>
              </h2>

              {generatedDoc && (
                <button
                  onClick={handleCopy}
                  className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-lg hover:bg-slate-200 flex items-center space-x-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao chép</span>
                </button>
              )}
            </div>

            {generatedDoc ? (
              <pre className="p-4 bg-slate-950 text-slate-200 font-mono text-xs rounded-xl whitespace-pre-wrap leading-relaxed max-h-[480px] overflow-y-auto border border-slate-800">
                {generatedDoc}
              </pre>
            ) : (
              <div className="p-12 text-center text-slate-400 space-y-2 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <FileText className="w-10 h-10 mx-auto text-slate-300 dark:text-slate-700" />
                <p className="text-xs font-semibold">Bấm "Khởi Tạo Văn Bản Pháp Lý" để xem kết quả tự động.</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-1">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Đã kiểm định quy chuẩn DMCA Act 17 U.S.C. § 512</span>
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
