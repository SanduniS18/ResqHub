import {
  ACCEPTED_DOC_TYPES,
  ACCEPTED_IMAGE_TYPES,
  MAX_DOCUMENT_SIZE_MB,
  MAX_IMAGE_SIZE_MB,
} from '../utils/constants';

export interface UploadValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): UploadValidationResult {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Unsupported format. Please upload JPG, JPEG, PNG, or WEBP images.',
    };
  }
  const sizeMb = file.size / (1024 * 1024);
  if (sizeMb > MAX_IMAGE_SIZE_MB) {
    return {
      valid: false,
      error: `Image is too large (${sizeMb.toFixed(1)} MB). Maximum allowed size is ${MAX_IMAGE_SIZE_MB} MB.`,
    };
  }
  return { valid: true };
}

export function validateDocumentFile(file: File): UploadValidationResult {
  if (!ACCEPTED_DOC_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Unsupported file type. Please upload PDF, JPG, or PNG documents.',
    };
  }
  const sizeMb = file.size / (1024 * 1024);
  if (sizeMb > MAX_DOCUMENT_SIZE_MB) {
    return {
      valid: false,
      error: `File exceeds maximum size of ${MAX_DOCUMENT_SIZE_MB} MB.`,
    };
  }
  return { valid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export async function createPreviewUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.readAsDataURL(file);
  });
}
