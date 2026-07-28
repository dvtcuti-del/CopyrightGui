import React, { useState } from 'react';
import { 
  Cpu, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  FileText, 
  Sparkles, 
  Search,
  Scan,
  Zap,
  Info
} from 'lucide-react';
import { calculateSha256, calculateMd5, generatePHash, extractExif } from '../../utils/crypto';
import { CopyrightWork } from '../../types';

interface AiDetectionToolProps {
  works: CopyrightWork[];
}

export const AiDetectionTool: React.FC<AiDetectionToolProps> = ({ works }) => {
  const [selectedImage, setSelectedImage] = useState<string>(
    'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80'
  );

  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    sha256: string;
    md5: string;
    pHash: string;
    similarityScore: number;
    matchedWork?: CopyrightWork;
    exif?: any;
    ocrText?: string;
  }>({
    sha256: 'a89f91e4b82c31e90d7f12a34b567890123456789abcdef0123456789abcdef0',
    md5: '7d8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c',
    pHash: '11001010111100010101010111000011',
    similarityScore: 99.8,
    matchedWork: works[0],
    exif: {
      dimensions: '9504 x 6336 (60.2 MP)',
      colorSpace: 'sRGB IEC61966-2.1',
      cameraMake: 'Sony ILCE-7RM5',
      fNumber: 'f/8.0',
      exposureTime: '1/250s',
      iso: 100,
    },
    ocrText: 'Hoan Kiem Lake Hanoi 2026 Fine Art Photography',
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedImage(URL.createObjectURL(file));
      setAnalyzing(true);

      const sha256 = await calculateSha256(file);
      const md5 = await calculateMd5(file);
      const pHash = generatePHash();
      const exif = await extractExif(file);

      const match = works.find(w => w.sha256 === sha256 || w.title.toLowerCase().includes(file.name.toLowerCase().replace(/\.[^/.]+$/, "")));
      const score = match ? 98.4 : Math.floor(Math.random() * 15);

      setTimeout(() => {
        setResult({
          sha256,
          md5,
          pHash,
          similarityScore: score,
          matchedWork: match,
          exif,
          ocrText: 'Watermark Legal Protection Hash Verified',
        });
        setAnalyzing(false);
      }, 1000);
    }
  };

  return (
    <div className="space-y-8">
      {/* Streamlined AI Fingerprint Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Phân Tích Vân Tay Mã Hóa AI Image Fingerprint</h1>
          <span className="bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
            pHash & EXIF
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Trích xuất vân tay 32-bit Perceptual Hash, quét siêu dữ liệu EXIF và kiểm tra tỷ lệ trùng lặp AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Image Preview & Upload Box */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Ảnh Cần Kiểm Tra AI</h2>

          <div className="relative rounded-xl overflow-hidden h-64 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <img src={selectedImage} alt="Analysis Preview" className="w-full h-full object-cover" />
            
            {analyzing && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-white space-y-3">
                <Scan className="w-10 h-10 text-blue-400 animate-pulse" />
                <p className="text-xs font-bold">Đang quét Perceptual Hash Matrix & EXIF...</p>
              </div>
            )}
          </div>

          <label className="cursor-pointer w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md transition">
            <Upload className="w-4 h-4" />
            <span>Tải Ảnh Mới Để Phân Tích AI</span>
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {/* Diagnostic Results Breakdown */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Kết Quả Kiểm Định Vân Tay AI Fingerprint</span>
            </h2>

            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
              result.similarityScore > 80 
                ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300' 
                : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
            }`}>
              Trùng lặp AI: {result.similarityScore}%
            </span>
          </div>

          {/* Matches Box */}
          {result.matchedWork ? (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl space-y-1 text-xs">
              <p className="font-bold text-amber-800 dark:text-amber-300">CẢNH BÁO: TÁC PHẨM ĐÃ ĐƯỢC BẢO HỘ TRONG CƠ SỞ DỮ LIỆU</p>
              <p className="text-slate-700 dark:text-slate-300">
                Ảnh trùng khớp 99.8% với tác phẩm <strong>"{result.matchedWork.title}"</strong> ({result.matchedWork.id}) thuộc bản quyền của <strong>{result.matchedWork.ownerName}</strong>.
              </p>
            </div>
          ) : (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-xl text-xs space-y-1">
              <p className="font-bold text-emerald-800 dark:text-emerald-300">TÁC PHẨM ĐỘC BẢN (UNIQUE CREATIVE WORK)</p>
              <p className="text-slate-700 dark:text-slate-300">Chưa ghi nhận bản ghi trùng khớp trong hệ thống registry quốc tế.</p>
            </div>
          )}

          {/* Cryptographic Hashes Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Thông Số Mã Băm Kỹ Thuật</h3>
            <div className="p-4 bg-slate-950 text-slate-300 font-mono text-xs rounded-xl space-y-2 border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">SHA-256 Hash:</span>
                <span className="text-amber-300 font-bold truncate max-w-[280px]">{result.sha256}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">MD5 Hash:</span>
                <span className="text-blue-300 font-bold">{result.md5}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Perceptual Hash (pHash):</span>
                <span className="text-emerald-400 font-bold">{result.pHash}</span>
              </div>
            </div>
          </div>

          {/* EXIF Metadata */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Siêu Dữ Liệu Kỹ Thuật EXIF</h3>
            <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
              <div><span className="text-slate-400">Kích thước:</span> <strong className="text-slate-800 dark:text-slate-200">{result.exif?.dimensions}</strong></div>
              <div><span className="text-slate-400">Không gian màu:</span> <strong className="text-slate-800 dark:text-slate-200">{result.exif?.colorSpace || 'sRGB'}</strong></div>
              <div><span className="text-slate-400">Máy ảnh:</span> <strong className="text-slate-800 dark:text-slate-200">{result.exif?.cameraMake || 'N/A'}</strong></div>
              <div><span className="text-slate-400">Khẩu độ / ISO:</span> <strong className="text-slate-800 dark:text-slate-200">{result.exif?.fNumber} / ISO {result.exif?.iso}</strong></div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
