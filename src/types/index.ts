export type Language = 'vi' | 'en' | 'zh' | 'ja' | 'ko' | 'fr' | 'de' | 'es';

export type UserRole = 
  | 'Super Admin' 
  | 'Legal Manager' 
  | 'Copyright Specialist' 
  | 'Reviewer' 
  | 'Moderator' 
  | 'Support' 
  | 'Finance'
  | 'Creator';

export type WorkCategory = 
  | 'Photography' 
  | 'Digital Art' 
  | 'AI Generated Art' 
  | 'Brand Design & Logo' 
  | '3D Render & Motion' 
  | 'Illustration & Vector' 
  | 'UI/UX & Web Design' 
  | 'Document & PDF Art'
  | 'Video & Motion Asset';

export type LicenseType = 
  | 'Commercial License' 
  | 'Editorial License' 
  | 'Exclusive Rights' 
  | 'Creative Commons BY-NC-SA' 
  | 'Full Copyright Transfer';

export type CopyrightStatus = 'Verified' | 'Pending' | 'Rejected' | 'Expired';

export type DmcaStatus = 'Submitted' | 'Under Review' | 'Accepted' | 'Rejected' | 'Resolved';

export type SocialPlatform = 
  | 'Facebook' 
  | 'Instagram' 
  | 'Threads' 
  | 'Messenger' 
  | 'TikTok' 
  | 'YouTube' 
  | 'Pinterest' 
  | 'X' 
  | 'Reddit';

export interface ExifData {
  cameraMake?: string;
  cameraModel?: string;
  exposureTime?: string;
  fNumber?: string;
  iso?: number;
  focalLength?: string;
  colorSpace?: string;
  dimensions: string;
  fileSize: string;
  mimeType: string;
}

export interface CopyrightWork {
  id: string; // e.g., CR-2026-000000145
  title: string;
  description: string;
  category: WorkCategory;
  country: string;
  creationDate: string;
  publicationDate: string;
  imageUrl: string;
  thumbUrl: string;
  
  // Hashes & Fingerprints
  sha256: string;
  md5: string;
  pHash: string; // Perceptual Hash matrix
  timestamp: string;
  version: number;

  // Ownership Details
  ownerName: string;
  coOwners?: string[];
  ownerEmail: string;
  ownerPhone?: string;
  ownerWebsite?: string;
  ownerAvatar?: string;
  lawfulDeclaration: boolean;

  // Legal
  licenseType: LicenseType;
  exclusiveRights: boolean;
  status: CopyrightStatus;
  
  // Verification details
  verificationUrl: string;
  digitalSignature: string;
  blockchainTimestamp?: string;
  exif: ExifData;
  viewsCount: number;
  downloadsCount: number;
  createdAt: string;
}

export interface DmcaReport {
  id: string; // e.g. DMCA-2026-089
  workId: string;
  workTitle: string;
  reporterName: string;
  reporterEmail: string;
  platform: SocialPlatform;
  infringingUrl: string;
  originalUrl: string;
  infringementDescription: string;
  evidencePackageUrl?: string;
  status: DmcaStatus;
  submittedAt: string;
  updatedAt: string;
  timeline: {
    status: DmcaStatus;
    timestamp: string;
    note: string;
  }[];
}

export interface SystemAuditLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  action: string;
  target: string;
  ipAddress: string;
  status: 'Success' | 'Failed' | 'Warning';
}

export interface ApiKeyItem {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
  lastUsedAt: string;
  status: 'Active' | 'Revoked';
}
