import React, { useState, useEffect } from 'react';
import { Language, UserRole, CopyrightWork, DmcaReport, SystemAuditLog, ApiKeyItem } from './types';
import { INITIAL_WORKS, INITIAL_DMCA_REPORTS, INITIAL_AUDIT_LOGS, INITIAL_API_KEYS } from './data/initialData';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { UploadSection } from './components/upload/UploadSection';
import { SearchSection } from './components/search/SearchSection';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { AdminPanel } from './components/admin/AdminPanel';
import { LegalPanel } from './components/legal/LegalPanel';
import { DmcaCenter } from './components/dmca/DmcaCenter';
import { AiDetectionTool } from './components/ai/AiDetectionTool';
import { SecurityPanel } from './components/security/SecurityPanel';
import { RegisterModal } from './components/registration/RegisterModal';
import { CertificateModal } from './components/certificate/CertificateModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [lang, setLang] = useState<Language>('vi');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [userRole, setUserRole] = useState<UserRole>('Creator');

  // Application Data States
  const [works, setWorks] = useState<CopyrightWork[]>(INITIAL_WORKS);
  const [dmcaReports, setDmcaReports] = useState<DmcaReport[]>(INITIAL_DMCA_REPORTS);
  const [auditLogs, setAuditLogs] = useState<SystemAuditLog[]>(INITIAL_AUDIT_LOGS);
  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(INITIAL_API_KEYS);

  // Modals & Search Query States
  const [selectedCertWork, setSelectedCertWork] = useState<CopyrightWork | null>(null);
  const [registerModalOpen, setRegisterModalOpen] = useState<boolean>(false);
  const [stagedRegisterItem, setStagedRegisterItem] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Apply dark mode class to root document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handlers
  const handleAddNewWork = (newWork: CopyrightWork) => {
    setWorks((prev) => [newWork, ...prev]);
    setRegisterModalOpen(false);
    setStagedRegisterItem(null);
    setSelectedCertWork(newWork); // Open certificate immediately upon registration

    // Add audit log entry
    const newLog: SystemAuditLog = {
      id: `LOG-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: new Date().toISOString(),
      user: newWork.ownerName,
      role: 'Creator',
      action: 'Đăng ký Tác Phẩm Bản Quyền Mới',
      target: newWork.id,
      ipAddress: '113.190.24.102',
      status: 'Success',
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const handleApproveWork = (id: string) => {
    setWorks((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: 'Verified' as const } : w))
    );
    alert(`Đã phê duyệt tác phẩm ${id} thành công!`);
  };

  const handleRejectWork = (id: string) => {
    setWorks((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: 'Rejected' as const } : w))
    );
    alert(`Đã từ chối tác phẩm ${id}.`);
  };

  const handleSubmitDmcaReport = (newReport: DmcaReport) => {
    setDmcaReports((prev) => [newReport, ...prev]);
  };

  const handleCreateApiKey = (name: string) => {
    const newKey: ApiKeyItem = {
      id: `key-${Date.now()}`,
      name,
      keyPrefix: `cg_live_${Math.random().toString(36).substring(2, 8)}...`,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsedAt: 'Vừa tạo',
      status: 'Active',
    };
    setApiKeys((prev) => [newKey, ...prev]);
  };

  const handleRevokeApiKey = (id: string) => {
    setApiKeys((prev) => prev.filter((k) => k.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors selection:bg-blue-600 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userRole={userRole}
        setUserRole={setUserRole}
        onQuickSearch={(query) => {
          setSearchQuery(query);
          setCurrentTab('verify');
        }}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <div className="space-y-12 pb-16">
            <HeroSection
              lang={lang}
              onNavigate={setCurrentTab}
              onOpenSampleCert={() => setSelectedCertWork(works[0])}
            />

            {/* Upload Zone Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <UploadSection
                onFilesProcessed={(items) => {
                  if (items.length > 0) {
                    setStagedRegisterItem(items[0]);
                  }
                }}
                onProceedToRegister={(item) => {
                  setStagedRegisterItem(item);
                  setRegisterModalOpen(true);
                }}
              />
            </div>
          </div>
        )}

        {currentTab === 'register' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <UploadSection
              onFilesProcessed={(items) => {
                if (items.length > 0) {
                  setStagedRegisterItem(items[0]);
                }
              }}
              onProceedToRegister={(item) => {
                setStagedRegisterItem(item);
                setRegisterModalOpen(true);
              }}
            />
          </div>
        )}

        {currentTab === 'verify' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <SearchSection
              works={works}
              initialQuery={searchQuery}
              onSelectWork={setSelectedCertWork}
            />
          </div>
        )}

        {currentTab === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <UserDashboard
              works={works}
              dmcaReports={dmcaReports}
              onNavigateToRegister={() => setRegisterModalOpen(true)}
              onSelectWork={setSelectedCertWork}
              onSubmitDmcaForWork={(work) => {
                setCurrentTab('dmca');
              }}
            />
          </div>
        )}

        {currentTab === 'dmca' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <DmcaCenter
              dmcaReports={dmcaReports}
              registeredWorks={works}
              onSubmitNewReport={handleSubmitDmcaReport}
            />
          </div>
        )}

        {currentTab === 'ai-detection' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AiDetectionTool works={works} />
          </div>
        )}

        {currentTab === 'legal' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <LegalPanel />
          </div>
        )}

        {currentTab === 'admin' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AdminPanel
              userRole={userRole}
              works={works}
              auditLogs={auditLogs}
              onApproveWork={handleApproveWork}
              onRejectWork={handleRejectWork}
            />
          </div>
        )}

        {currentTab === 'security' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <SecurityPanel
              apiKeys={apiKeys}
              onCreateApiKey={handleCreateApiKey}
              onRevokeApiKey={handleRevokeApiKey}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} onNavigate={setCurrentTab} />

      {/* Registration Modal Wizard */}
      {registerModalOpen && (
        <RegisterModal
          initialFileItem={stagedRegisterItem}
          onClose={() => {
            setRegisterModalOpen(false);
            setStagedRegisterItem(null);
          }}
          onSuccess={handleAddNewWork}
        />
      )}

      {/* Official Certificate View Modal */}
      {selectedCertWork && (
        <CertificateModal
          work={selectedCertWork}
          onClose={() => setSelectedCertWork(null)}
        />
      )}

    </div>
  );
}
