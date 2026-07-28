import React, { useState } from 'react';
import { 
  Lock, 
  Key, 
  ShieldCheck, 
  CheckCircle, 
  PlusCircle, 
  Copy, 
  Trash2, 
  Globe, 
  Code, 
  Terminal, 
  Smartphone,
  Cpu
} from 'lucide-react';
import { ApiKeyItem } from '../../types';
import { QRCodeSVG } from 'qrcode.react';

interface SecurityPanelProps {
  apiKeys: ApiKeyItem[];
  onCreateApiKey: (name: string) => void;
  onRevokeApiKey: (id: string) => void;
}

export const SecurityPanel: React.FC<SecurityPanelProps> = ({
  apiKeys,
  onCreateApiKey,
  onRevokeApiKey,
}) => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [newKeyName, setNewKeyName] = useState('');
  const [showQr2FA, setShowQr2FA] = useState(false);
  const [activeApiTab, setActiveApiTab] = useState<'keys' | 'swagger' | 'webhooks'>('keys');

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (newKeyName.trim()) {
      onCreateApiKey(newKeyName.trim());
      setNewKeyName('');
      alert('Đã tạo API Key mới thành công!');
    }
  };

  return (
    <div className="space-y-8">
      {/* Streamlined Security Header */}
      <div className="pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-2">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Bảo Mật & Developer API Gateway</h1>
          <span className="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            AES-256 & 2FA
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Quản lý xác thực 2 yếu tố 2FA, tạo chìa khóa API Key, tài liệu REST API (Swagger) và cài đặt Webhook events.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Security Settings */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* 2FA Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Two-Factor Authentication (2FA)</h3>
                  <p className="text-xs text-slate-500">Google Authenticator / Authy</p>
                </div>
              </div>

              <button
                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                className={`w-12 h-6 rounded-full transition p-1 flex items-center ${
                  twoFactorEnabled ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white shadow-md"></span>
              </button>
            </div>

            {twoFactorEnabled && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>2FA ĐANG BẬT & BẢO VỆ TÀI KHOẢN</span>
                </div>
                <button
                  onClick={() => setShowQr2FA(!showQr2FA)}
                  className="text-xs text-blue-600 dark:text-blue-400 underline font-semibold"
                >
                  {showQr2FA ? 'Ẩn mã QR Khôi phục' : 'Hiển thị mã QR cài đặt Authenticator'}
                </button>

                {showQr2FA && (
                  <div className="p-3 bg-white rounded-lg flex flex-col items-center justify-center space-y-2">
                    <QRCodeSVG value="otpauth://totp/CopyrightGuard:an.nguyen@copyrightguard.vn?secret=JBSWY3DPEHPK3PXP&issuer=CopyrightGuard" size={120} />
                    <span className="text-[10px] font-mono text-slate-600">Secret: JBSWY3DPEHPK3PXP</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cloudflare Turnstile & Security Badges */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-3 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white">Cấu Hình Bảo Mật Hệ Thống</h3>
            
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span>Cloudflare Turnstile Protection</span>
              <span className="text-emerald-600 font-bold">Active</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span>Rate Limit API Threshold</span>
              <span className="text-slate-700 dark:text-slate-300 font-bold">10,000 req/min</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span>AES-256-GCM Hash Encryption</span>
              <span className="text-emerald-600 font-bold">Hardware Sealed</span>
            </div>
          </div>

        </div>

        {/* Right API Keys & Swagger Documentation */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-6">
          
          {/* Sub Navigation */}
          <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <button
              onClick={() => setActiveApiTab('keys')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeApiTab === 'keys' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Quản Lý API Key
            </button>
            <button
              onClick={() => setActiveApiTab('swagger')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeApiTab === 'swagger' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Tài Liệu REST API (Swagger)
            </button>
            <button
              onClick={() => setActiveApiTab('webhooks')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                activeApiTab === 'webhooks' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              Cấu Hình Webhooks
            </button>
          </div>

          {/* API KEYS TAB */}
          {activeApiTab === 'keys' && (
            <div className="space-y-4">
              <form onSubmit={handleCreateKey} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="Đặt tên cho API Key mới (VD: Production Server)..."
                  className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center space-x-1"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Tạo Key Mới</span>
                </button>
              </form>

              <div className="space-y-3">
                {apiKeys.map((key) => (
                  <div key={key.id} className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{key.name}</p>
                      <p className="font-mono text-amber-600 dark:text-amber-400 font-bold mt-0.5">{key.keyPrefix}</p>
                      <p className="text-[10px] text-slate-400">Tạo ngày: {key.createdAt} • Dùng gần nhất: {key.lastUsedAt}</p>
                    </div>

                    <button
                      onClick={() => onRevokeApiKey(key.id)}
                      className="p-2 text-rose-600 hover:bg-rose-100 dark:hover:bg-rose-950 rounded-lg transition"
                      title="Thu hồi key"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SWAGGER REST API DOCS TAB */}
          {activeApiTab === 'swagger' && (
            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-emerald-950/80 text-emerald-300 rounded-xl border border-emerald-800 font-bold flex justify-between items-center">
                <span>GET /api/v1/verify/{'{copyrightId}'}</span>
                <span className="text-[10px] uppercase bg-emerald-900 px-2 py-0.5 rounded">200 OK</span>
              </div>

              <pre className="p-4 bg-slate-950 text-slate-200 rounded-xl text-[11px] leading-relaxed border border-slate-800 overflow-x-auto">
{`{
  "status": "success",
  "data": {
    "copyrightId": "CR-2026-000000145",
    "status": "VERIFIED",
    "workTitle": "Morning mist over Hoan Kiem Lake",
    "owner": "Nguyen Van An",
    "sha256": "a89f91e4b82c31e90d7f12a34b567890123456789abcdef0123456789abcdef0",
    "pHash": "11001010111100010101010111000011",
    "blockchainLedger": "Solana Block #8492019"
  }
}`}
              </pre>

              <div className="p-3 bg-blue-950/80 text-blue-300 rounded-xl border border-blue-800 font-bold flex justify-between items-center">
                <span>POST /api/v1/register</span>
                <span className="text-[10px] uppercase bg-blue-900 px-2 py-0.5 rounded">201 CREATED</span>
              </div>
            </div>
          )}

          {/* WEBHOOKS TAB */}
          {activeApiTab === 'webhooks' && (
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Webhook Endpoint URL</label>
                <input
                  type="url"
                  defaultValue="https://api.yourdomain.com/webhooks/copyrightguard"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="font-bold text-slate-800 dark:text-slate-200 block">Sự kiện lắng nghe (Trigger Events):</span>
                <label className="flex items-center space-x-2"><input type="checkbox" defaultChecked /><span>copyright.registered (Tác phẩm mới đăng ký)</span></label>
                <label className="flex items-center space-x-2"><input type="checkbox" defaultChecked /><span>dmca.takedown.resolved (Khiếu nại DMCA giải quyết thành công)</span></label>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
