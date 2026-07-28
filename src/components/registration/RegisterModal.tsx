import React, { useState } from 'react';
import { 
  ShieldCheck, 
  X, 
  CheckCircle, 
  FileText, 
  User, 
  Globe, 
  CreditCard, 
  ArrowRight, 
  Lock, 
  AlertCircle,
  Sparkles,
  Calendar,
  Building,
  Upload
} from 'lucide-react';
import { CopyrightWork, WorkCategory, LicenseType } from '../../types';
import { generateCopyrightId, generateDigitalSignature } from '../../utils/crypto';
import confetti from 'canvas-confetti';

interface RegisterModalProps {
  initialFileItem?: {
    file: File;
    previewUrl: string;
    sha256: string;
    md5: string;
    pHash: string;
    exif?: any;
  } | null;
  onClose: () => void;
  onSuccess: (newWork: CopyrightWork) => void;
}

export const RegisterModal: React.FC<RegisterModalProps> = ({
  initialFileItem,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form Fields
  const [title, setTitle] = useState(initialFileItem?.file?.name ? initialFileItem.file.name.replace(/\.[^/.]+$/, "") : '');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<WorkCategory>('Photography');
  const [country, setCountry] = useState('Vietnam');
  const [creationDate, setCreationDate] = useState('2026-06-01');
  const [publicationDate, setPublicationDate] = useState('2026-06-10');
  
  // Owner Fields
  const [ownerName, setOwnerName] = useState('Nguyễn Văn An');
  const [coOwners, setCoOwners] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('an.nguyen@copyrightguard.vn');
  const [ownerPhone, setOwnerPhone] = useState('+84 908 123 456');
  const [ownerWebsite, setOwnerWebsite] = useState('https://annguyen-portfolio.com');
  const [lawfulDeclaration, setLawfulDeclaration] = useState(false);
  const [licenseType, setLicenseType] = useState<LicenseType>('Exclusive Rights');

  // Image Preview
  const [imageUrl, setImageUrl] = useState(
    initialFileItem?.previewUrl || 
    'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80'
  );

  // Payment choice
  const [paymentMethod, setPaymentMethod] = useState<'VNPay' | 'MoMo' | 'Stripe' | 'PayPal'>('VNPay');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lawfulDeclaration) {
      alert('Vui lòng tích chọn cam kết chủ sở hữu hợp pháp trước khi tiếp tục!');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const copyrightId = generateCopyrightId();
      const digitalSignature = generateDigitalSignature();

      const newWork: CopyrightWork = {
        id: copyrightId,
        title: title || 'Tác phẩm sáng tạo chưa đặt tên',
        description: description || 'Tác phẩm được đăng ký và bảo hộ bản quyền trên hệ thống CopyrightGuard.',
        category,
        country,
        creationDate,
        publicationDate,
        imageUrl,
        thumbUrl: imageUrl,
        sha256: initialFileItem?.sha256 || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        md5: initialFileItem?.md5 || 'd41d8cd98f00b204e9800998ecf8427e',
        pHash: initialFileItem?.pHash || '11001010111100010101010111000011',
        timestamp: new Date().toISOString(),
        version: 1,
        ownerName,
        coOwners: coOwners ? coOwners.split(',').map(s => s.trim()) : undefined,
        ownerEmail,
        ownerPhone,
        ownerWebsite,
        lawfulDeclaration: true,
        licenseType,
        exclusiveRights: licenseType === 'Exclusive Rights',
        status: 'Verified',
        verificationUrl: `https://copyrightguard.org/verify/${copyrightId}`,
        digitalSignature,
        blockchainTimestamp: `Block #${Math.floor(8000000 + Math.random() * 1000000)} - Legal Ledger`,
        exif: initialFileItem?.exif || {
          dimensions: '3840 x 2160 (8.3 MP)',
          fileSize: '12.4 MB',
          mimeType: 'image/jpeg',
          cameraMake: 'Professional Digital Asset',
        },
        viewsCount: 1,
        downloadsCount: 0,
        createdAt: new Date().toISOString(),
      };

      // Confetti celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      setIsSubmitting(false);
      onSuccess(newWork);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-amber-400 font-bold shadow-md">
              <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Đăng Ký Bản Quyền Tác Phẩm Mới</h2>
              <p className="text-xs text-slate-400">Quy trình LegalTech chuẩn quốc tế - Cấp Copyright ID & Bằng chứng nhận PDF</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Wizard Progress Bar */}
        <div className="bg-slate-100 dark:bg-slate-800/60 px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
          <div className={`flex items-center space-x-1.5 ${step >= 1 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 flex items-center justify-center font-bold">1</span>
            <span>Thông tin Tác phẩm</span>
          </div>
          <div className="h-0.5 w-12 bg-slate-300 dark:bg-slate-700"></div>
          <div className={`flex items-center space-x-1.5 ${step >= 2 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 flex items-center justify-center font-bold">2</span>
            <span>Chủ sở hữu & Giấy phép</span>
          </div>
          <div className="h-0.5 w-12 bg-slate-300 dark:bg-slate-700"></div>
          <div className={`flex items-center space-x-1.5 ${step >= 3 ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/60 flex items-center justify-center font-bold">3</span>
            <span>Xác nhận & Cấp Bằng</span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Tên Tác Phẩm Sáng Tạo *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="VD: Bức tranh Hoàng Hôn Hồ Gươm 2026"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Danh Mục Tác Phẩm *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as WorkCategory)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  >
                    <option value="Photography">Nhiếp ảnh (Photography)</option>
                    <option value="Digital Art">Đồ họa Kỹ thuật số (Digital Art)</option>
                    <option value="AI Generated Art">Tác phẩm Tạo bởi AI (AI Art)</option>
                    <option value="Brand Design & Logo">Thiết kế Thương hiệu & Logo</option>
                    <option value="3D Render & Motion">Render 3D & Chuyển động</option>
                    <option value="Illustration & Vector">Minh họa Vector (Illustration)</option>
                    <option value="UI/UX & Web Design">Giao diện UI/UX & Web</option>
                    <option value="Document & PDF Art">Tài liệu & Hồ sơ PDF Art</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Quốc Gia Đăng Ký
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Ngày Sáng Tạo
                  </label>
                  <input
                    type="date"
                    value={creationDate}
                    onChange={(e) => setCreationDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Ngày Công Bố Đầu Tiên
                  </label>
                  <input
                    type="date"
                    value={publicationDate}
                    onChange={(e) => setPublicationDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Mô Tả Chi Tiết Tác Phẩm
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Mô tả bối cảnh sáng tạo, công cụ sử dụng (máy ảnh, phần mềm đồ họa, thông số...)"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center space-x-2 shadow-md"
                >
                  <span>Tiếp tục: Chủ sở hữu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Họ và Tên Tác Giả / Chủ Sở Hữu Chính *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Liên Hệ *
                  </label>
                  <input
                    type="email"
                    required
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Đồng Sở Hữu (Nếu có)
                  </label>
                  <input
                    type="text"
                    value={coOwners}
                    onChange={(e) => setCoOwners(e.target.value)}
                    placeholder="Phân cách bằng dấu phẩy"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Website / Portfolio
                  </label>
                  <input
                    type="url"
                    value={ownerWebsite}
                    onChange={(e) => setOwnerWebsite(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Loại Giấy Phép & Quyền Hạn (License Type) *
                  </label>
                  <select
                    value={licenseType}
                    onChange={(e) => setLicenseType(e.target.value as LicenseType)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="Exclusive Rights">Quyền Sở Hữu Độc Quyền (Exclusive Rights)</option>
                    <option value="Commercial License">Giấy Phép Thương Mại (Commercial License)</option>
                    <option value="Editorial License">Giấy Phép Báo Chí / Biển Biên Tập (Editorial)</option>
                    <option value="Creative Commons BY-NC-SA">Creative Commons BY-NC-SA</option>
                    <option value="Full Copyright Transfer">Chuyển Nhượng Toàn Bộ Bản Quyền</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-lg text-xs"
                >
                  Quay lại
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs flex items-center space-x-2 shadow-md"
                >
                  <span>Tiếp tục: Cam kết & Thanh toán</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-5">
              {/* Legal Declaration */}
              <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl space-y-2">
                <div className="flex items-center space-x-2 text-amber-800 dark:text-amber-300 font-bold text-xs">
                  <AlertCircle className="w-4 h-4" />
                  <span>Cam kết Pháp lý Tuyên bố Chủ sở hữu</span>
                </div>
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lawfulDeclaration}
                    onChange={(e) => setLawfulDeclaration(e.target.checked)}
                    className="mt-1 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    Tôi xin cam đoan dưới hình phạt về tội khai man rằng tôi là chủ sở hữu hợp pháp duy nhất (hoặc đại diện được ủy quyền hợp pháp) của tác phẩm này. Toàn bộ thông tin đăng ký là hoàn toàn chính xác.
                  </span>
                </label>
              </div>

              {/* Fee & Payment simulation */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Lệ phí Đăng ký & Cấp Bằng Chứng Nhận</p>
                  <p className="text-[11px] text-slate-500">Bao gồm mã băm SHA256, Dấu thời gian & Lưu trữ Quốc tế</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-blue-600 dark:text-blue-400">250,000 VNĐ</span>
                  <span className="text-[10px] text-slate-400 block">/ 1 Tác phẩm (Vĩnh viễn)</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Phương thức Thanh toán</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['VNPay', 'MoMo', 'Stripe', 'PayPal'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-3 rounded-lg border text-xs font-bold transition ${
                        paymentMethod === method
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                          : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-lg text-xs"
                >
                  Quay lại
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || !lawfulDeclaration}
                  className={`px-7 py-3 rounded-xl font-bold text-xs flex items-center space-x-2 text-white shadow-lg transition ${
                    isSubmitting || !lawfulDeclaration
                      ? 'bg-slate-400 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
                  }`}
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>{isSubmitting ? 'Đang cấp Bằng Chứng Nhận...' : 'Xác Nhận Đăng Ký & Cấp Bằng'}</span>
                </button>
              </div>
            </div>
          )}

        </form>

      </div>
    </div>
  );
};
