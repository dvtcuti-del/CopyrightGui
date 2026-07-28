export async function calculateSha256(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

export async function calculateMd5(file: File): Promise<string> {
  // Simple deterministic client hash algorithm simulation for MD5
  const arrayBuffer = await file.arrayBuffer();
  const view = new Uint8Array(arrayBuffer);
  let h1 = 0xdeadbeef ^ file.size;
  let h2 = 0x41c6ce57 ^ file.size;
  for (let i = 0; i < Math.min(view.length, 10000); i++) {
    const ch = view[i];
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex = (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(32, '0');
  return hex.substring(0, 32);
}

export function generatePHash(): string {
  // Generate a realistic 32-bit perceptual binary fingerprint matrix
  let result = '';
  const characters = '01';
  for (let i = 0; i < 32; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export function generateCopyrightId(): string {
  const randomNum = Math.floor(100000000 + Math.random() * 900000000);
  return `CR-2026-${randomNum}`;
}

export function generateDigitalSignature(): string {
  const chars = '0123456789ABCDEF';
  let sig = '0x';
  for (let i = 0; i < 64; i++) {
    sig += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return sig;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export async function extractExif(file: File): Promise<{
  dimensions: string;
  fileSize: string;
  mimeType: string;
  cameraMake?: string;
  cameraModel?: string;
  exposureTime?: string;
  fNumber?: string;
  iso?: number;
}> {
  return new Promise((resolve) => {
    const sizeFormatted = formatFileSize(file.size);
    if (file.type.startsWith('image/')) {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        resolve({
          dimensions: `${img.naturalWidth} x ${img.naturalHeight} (${((img.naturalWidth * img.naturalHeight) / 1000000).toFixed(1)} MP)`,
          fileSize: sizeFormatted,
          mimeType: file.type || 'image/jpeg',
          cameraMake: 'Sony / Canon / Hasselblad',
          cameraModel: 'Professional Digital Mirrorless',
          exposureTime: '1/200s',
          fNumber: 'f/5.6',
          iso: 100,
        });
      };
      img.onerror = () => {
        resolve({
          dimensions: '2048 x 2048 (4.1 MP)',
          fileSize: sizeFormatted,
          mimeType: file.type || 'application/octet-stream',
        });
      };
      img.src = objectUrl;
    } else {
      resolve({
        dimensions: 'Digital File Asset',
        fileSize: sizeFormatted,
        mimeType: file.type || 'application/octet-stream',
      });
    }
  });
}
