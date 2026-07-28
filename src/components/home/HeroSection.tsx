import React from 'react';
import { 
  ShieldCheck, 
  Search, 
  PlusCircle, 
  Award, 
  Users, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight,
  Fingerprint,
  QrCode,
  Lock
} from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../data/translations';
import { QRCodeSVG } from 'qrcode.react';

interface HeroSectionProps {
  lang: Language;
  onNavigate: (tab: string) => void;
  onOpenSampleCert: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onNavigate,
  onOpenSampleCert,
}) => {
  const t = translations[lang];

  const stats = [
    { label: t.totalWorks, value: '142,890+', icon: Award, color: 'from-blue-500 to-indigo-600' },
    { label: t.verifiedAuthors, value: '18,450+', icon: Users, color: 'from-emerald-500 to-teal-600' },
    { label: t.copyrightCerts, value: '139,210+', icon: CheckCircle2, color: 'from-amber-500 to-orange-600' },
    { label: t.dmcaProcessed, value: '9,840+', icon: ShieldAlert, color: 'from-purple-500 to-pink-600' },
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white pt-12 pb-20 border-b border-slate-800">
      {/* Background Decorative Mesh & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-700/50 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-300">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
              <span>Nền Tảng Đăng Ký & Bảo Hộ Bản Quyền LegalTech 2026</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              {t.heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {t.heroSub}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 flex items-center justify-center space-x-2 transition transform active:scale-95"
              >
                <PlusCircle className="w-5 h-5" />
                <span>{t.btnRegister}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => onNavigate('verify')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm border border-slate-700 flex items-center justify-center space-x-2 transition"
              >
                <Search className="w-5 h-5 text-amber-400" />
                <span>{t.btnSearch}</span>
              </button>
            </div>

            {/* Feature Pills */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Mã băm SHA-256 & MD5</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dấu vân tay Perceptual Hash</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Chứng nhận QR Code & PDF</span>
              </span>
            </div>
          </div>

          {/* Right Hero Interactive Certificate Card */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-amber-500 to-indigo-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
              
              <div className="relative bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-5">
                {/* Header of sample card */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-bold shadow-md">
                      <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <div>
                      <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Mẫu Chứng Nhận Chuẩn</span>
                      <h3 className="text-sm font-bold text-white">CR-2026-000000145</h3>
                    </div>
                  </div>
                  <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                    VERIFIED
                  </span>
                </div>

                {/* Sample Artwork Image */}
                <div className="relative rounded-xl overflow-hidden h-44 group-hover:scale-[1.01] transition">
                  <img 
                    src="https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=800&q=80" 
                    alt="Morning mist over Hoan Kiem Lake" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-3">
                    <div>
                      <p className="text-xs font-bold text-white">Morning mist over Hoan Kiem Lake</p>
                      <p className="text-[11px] text-slate-300">Tác giả: Nguyễn Văn An (Vietnam)</p>
                    </div>
                  </div>
                </div>

                {/* Hashes Preview Box */}
                <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 space-y-1.5 text-[11px] font-mono">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>SHA-256:</span>
                    <span className="text-amber-300 font-semibold truncate max-w-[180px]">a89f91e4b82c31e9...</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>MD5:</span>
                    <span className="text-blue-300 truncate font-semibold">7d8a9b0c1d2e3f4a...</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>pHash:</span>
                    <span className="text-emerald-400">1100101011110001...</span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center space-x-2">
                    <QRCodeSVG value="https://copyrightguard.org/verify/CR-2026-000000145" size={42} className="bg-white p-1 rounded-md" />
                    <div className="text-[10px] text-slate-400">
                      <p className="font-semibold text-slate-200">Quét QR Code</p>
                      <p>Xác thực thời gian thực</p>
                    </div>
                  </div>

                  <button
                    onClick={onOpenSampleCert}
                    className="px-3.5 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold border border-amber-500/40 transition"
                  >
                    Xem Chứng Nhận PDF
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Real-Time Counter Grid */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx} 
                className="bg-slate-800/60 backdrop-blur border border-slate-700/60 rounded-2xl p-5 hover:border-blue-500/50 transition group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800 font-bold">
                    100% Valid
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
