import React, { useRef } from 'react';
import { 
  ShieldCheck, 
  Download, 
  Printer, 
  Share2, 
  X, 
  CheckCircle, 
  Copy, 
  ExternalLink,
  Award,
  Lock,
  QrCode
} from 'lucide-react';
import { CopyrightWork } from '../../types';
import { QRCodeSVG } from 'qrcode.react';

interface CertificateModalProps {
  work: CopyrightWork;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ work, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(work.verificationUrl);
    alert('Đã sao chép liên kết xác minh: ' + work.verificationUrl);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-6 print:shadow-none print:border-none print:max-w-none">
        
        {/* Top Action Toolbar (Hidden when printing) */}
        <div className="bg-slate-900 text-white p-4 px-6 border-b border-slate-800 flex items-center justify-between print:hidden">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Bằng Chứng Nhận Bản Quyền Quốc Tế Official
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center space-x-1 transition"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Sao chép Link</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md flex items-center space-x-1.5 transition"
            >
              <Printer className="w-4 h-4" />
              <span>In / Tải PDF</span>
            </button>

            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-white rounded-lg transition">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE CERTIFICATE BODY */}
        <div ref={printRef} className="p-8 sm:p-12 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative print:p-8">
          
          {/* Certificate Gold Frame Border */}
          <div className="border-4 border-double border-amber-600/60 dark:border-amber-500/50 p-6 sm:p-10 rounded-xl relative bg-white dark:bg-slate-900 shadow-xl">
            
            {/* Watermark Background Seal */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
              <ShieldCheck className="w-96 h-96 text-amber-500" />
            </div>

            {/* Header Header */}
            <div className="text-center space-y-3 pb-8 border-b-2 border-amber-500/30">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-900 text-amber-400 shadow-lg border-2 border-amber-500/50 mx-auto mb-1">
                <ShieldCheck className="w-10 h-10 stroke-[2.2]" />
              </div>

              <div className="text-xs uppercase tracking-[0.3em] font-extrabold text-amber-600 dark:text-amber-400">
                INTERNATIONAL LEGALTECH COPYRIGHT REGISTRY
              </div>

              <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight text-slate-900 dark:text-white uppercase">
                Bằng Chứng Nhận Đăng Ký Bản Quyền
              </h1>

              <p className="text-xs text-slate-500 dark:text-slate-400 font-serif italic max-w-lg mx-auto">
                Cấp theo tiêu chuẩn Đạo luật Bản quyền Quốc tế & Công ước Berne bảo hộ tác phẩm văn hóa nghệ thuật và tài sản kỹ thuật số.
              </p>
            </div>

            {/* Main Certificate Content */}
            <div className="py-8 space-y-6">
              
              {/* Registration Number & Status */}
              <div className="flex flex-col sm:flex-row items-center justify-between bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px] uppercase font-semibold">Mã Số Đăng Ký (Copyright ID):</span>
                  <span className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">{work.id}</span>
                </div>
                <div className="mt-2 sm:mt-0 text-right">
                  <span className="text-slate-500 dark:text-slate-400 block text-[11px] uppercase font-semibold">Trạng Thái Bản Quyền:</span>
                  <span className="inline-flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 font-extrabold uppercase">
                    <CheckCircle className="w-4 h-4" />
                    <span>XÁC MINH HỢP PHÁP (VERIFIED)</span>
                  </span>
                </div>
              </div>

              {/* Work Thumbnail & Primary Details */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 flex justify-center">
                  <div className="w-48 h-48 rounded-xl overflow-hidden border-2 border-amber-500/40 shadow-md">
                    <img src={work.imageUrl} alt={work.title} className="w-full h-full object-cover" />
                  </div>
                </div>

                <div className="md:col-span-8 space-y-3 text-xs">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold block">Tên Tác Phẩm:</span>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white font-serif">{work.title}</h2>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold block">Chủ Sở Hữu Bản Quyền:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{work.ownerName}</span>
                    </div>

                    <div>
                      <span className="text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold block">Danh Mục Tác Phẩm:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{work.category}</span>
                    </div>

                    <div>
                      <span className="text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold block">Ngày Cấp Chứng Nhận:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{new Date(work.timestamp).toLocaleDateString('vi-VN')}</span>
                    </div>

                    <div>
                      <span className="text-slate-500 dark:text-slate-400 uppercase text-[10px] font-bold block">Loại Giấy Phép:</span>
                      <span className="font-bold text-amber-600 dark:text-amber-400">{work.licenseType}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cryptographic Proof Box */}
              <div className="bg-slate-900 text-slate-300 p-4 rounded-xl space-y-2 font-mono text-[11px] border border-slate-800">
                <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1">
                  XÁC THỰC MÃ BĂM MÃ HÓA (CRYPTOGRAPHIC PROOF)
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">SHA-256 File Hash:</span>
                  <span className="text-amber-300 font-bold truncate max-w-[280px] sm:max-w-none">{work.sha256}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">MD5 Hash:</span>
                  <span className="text-blue-300 font-bold">{work.md5}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Perceptual Hash Matrix:</span>
                  <span className="text-emerald-400 font-bold">{work.pHash}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-800 text-[10px]">
                  <span className="text-slate-500">Digital Signature:</span>
                  <span className="text-slate-400 truncate max-w-[240px]">{work.digitalSignature}</span>
                </div>
              </div>

            </div>

            {/* Footer Signatures & QR Code */}
            <div className="pt-6 border-t-2 border-amber-500/30 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end text-center sm:text-left">
              <div className="flex items-center space-x-3 justify-center sm:justify-start">
                <QRCodeSVG value={work.verificationUrl} size={64} className="bg-white p-1 rounded-md border border-slate-300" />
                <div className="text-[10px] text-slate-500 dark:text-slate-400">
                  <p className="font-bold text-slate-800 dark:text-slate-200">Quét để xác minh</p>
                  <p>Hệ thống tự động tra cứu</p>
                </div>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-amber-500 mx-auto flex items-center justify-center text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase">
                  SEAL 2026
                </div>
                <p className="text-[10px] text-slate-400 mt-1">Con Dấu Niêm Phong Kỹ Thuật Số</p>
              </div>

              <div className="text-center sm:text-right space-y-1">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">CopyrightGuard Legal Board</p>
                <div className="h-8 font-serif italic text-amber-600 dark:text-amber-400 font-bold text-sm">
                  Certified Electronic Seal
                </div>
                <p className="text-[10px] text-slate-400">Hội Đồng Pháp Lý Sở Hữu Trí Tuệ</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
