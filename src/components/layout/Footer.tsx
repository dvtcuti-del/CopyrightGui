import React from 'react';
import { ShieldCheck, Scale, Lock, FileCheck2, Globe, HeartHandshake } from 'lucide-react';
import { Language } from '../../types';
import { translations } from '../../data/translations';

interface FooterProps {
  lang: Language;
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = translations[lang];

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-900 to-indigo-950 flex items-center justify-center text-amber-400 border border-amber-500/30">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                Copyright<span className="text-blue-400">Guard</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Nền tảng đăng ký, bảo hộ và quản lý bản quyền tác phẩm hình ảnh và tài sản số hàng đầu. Tích hợp mã băm mã hóa SHA-256, Perceptual Hash, Dấu thời gian Blockchain và Trung tâm gỡ bỏ vi phạm DMCA tự động.
            </p>
            <div className="flex items-center space-x-4 pt-1">
              <div className="flex items-center space-x-1.5 text-emerald-400 text-[11px] font-medium bg-emerald-950/60 border border-emerald-800 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>ISO/IEC 27001 & WIPO Compliant</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-200 font-semibold text-xs uppercase tracking-wider mb-3">Tính năng hệ thống</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('register')} className="hover:text-amber-400 transition">
                  Đăng ký bản quyền tác phẩm
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify')} className="hover:text-amber-400 transition">
                  Tra cứu & Xác minh Copyright ID
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ai-detection')} className="hover:text-amber-400 transition">
                  Phân tích AI Image Fingerprint
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dmca')} className="hover:text-amber-400 transition">
                  Gửi yêu cầu gỡ bỏ vi phạm DMCA
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('legal')} className="hover:text-amber-400 transition">
                  Trợ lý AI Soạn thảo Văn bản Pháp lý
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Policies */}
          <div>
            <h4 className="text-slate-200 font-semibold text-xs uppercase tracking-wider mb-3">Pháp lý & Chính sách</h4>
            <ul className="space-y-2">
              <li><a href="#privacy" className="hover:text-amber-400 transition">Chính sách Bảo mật (Privacy Policy)</a></li>
              <li><a href="#terms" className="hover:text-amber-400 transition">Điều khoản Dịch vụ (Terms)</a></li>
              <li><a href="#dmca-policy" className="hover:text-amber-400 transition">Quy trình Khiếu nại DMCA</a></li>
              <li><a href="#copyright-law" className="hover:text-amber-400 transition">Luật Sở hữu Trí tuệ Việt Nam & Quốc tế</a></li>
              <li><a href="#cookie" className="hover:text-amber-400 transition">Chính sách Cookie & Dữ liệu</a></li>
            </ul>
          </div>

          {/* Developers & API */}
          <div>
            <h4 className="text-slate-200 font-semibold text-xs uppercase tracking-wider mb-3">API & Tích hợp</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('security')} className="hover:text-amber-400 transition">
                  Tài liệu REST & GraphQL API
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('security')} className="hover:text-amber-400 transition">
                  Quản lý API Key & Webhooks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('security')} className="hover:text-amber-400 transition">
                  Nhật ký Audit Logs & 2FA
                </button>
              </li>
              <li><a href="#status" className="hover:text-amber-400 transition flex items-center space-x-1">
                <span>Trạng thái Hệ thống Status</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
              </a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-slate-500 text-[11px] space-y-3 md:space-y-0">
          <div>
            © 2026 CopyrightGuard Inc. Registered LegalTech Platform. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1">
              <Lock className="w-3 h-3 text-slate-400" />
              <span>Mã hóa AES-256-GCM</span>
            </span>
            <span className="flex items-center space-x-1">
              <Scale className="w-3 h-3 text-slate-400" />
              <span>Thẩm quyền WIPO & DMCA</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
