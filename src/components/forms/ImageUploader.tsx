import React, { useRef, useState } from 'react';
import { Camera, RefreshCw, Trash2, UploadCloud, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import {
  createPreviewUrl,
  formatFileSize,
  validateImageFile,
} from '../../services/uploadService';

export interface ImageUploaderProps {
  previewUrl?: string | null;
  fileName?: string | null;
  fileSize?: number | null;
  onImageSelected: (file: File, previewUrl: string) => void;
  onRemove: () => void;
  error?: string;
  helperNote?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  previewUrl,
  fileName,
  fileSize,
  onImageSelected,
  onRemove,
  error,
  helperNote = 'Upload a clear photograph showing the animal. Images are checked by our AI-assisted validation system.',
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    const check = validateImageFile(file);
    if (!check.valid) {
      setLocalError(check.error || 'Invalid image file.');
      return;
    }
    setLocalError(null);
    const dataUrl = await createPreviewUrl(file);
    onImageSelected(file, dataUrl);
  };

  const onDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) await handleFile(file);
  };

  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await handleFile(file);
    e.target.value = '';
  };

  const displayError = error || localError;

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={onChange}
        className="hidden"
        aria-label="Upload animal photograph"
      />

      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all ${
            isDragging
              ? 'border-[#176B52] bg-[#E9F5EF]/70'
              : displayError
                ? 'border-[#DC4545] bg-[#FCEEEE]/30'
                : 'border-[#C9D8D0] bg-[#F7F9F7] hover:border-[#176B52] hover:bg-[#E9F5EF]/40'
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
            {isDragging ? (
              <UploadCloud className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Camera className="h-7 w-7" aria-hidden="true" />
            )}
          </div>
          <p className="mt-4 text-sm font-semibold text-[#26352E]">
            Drag and drop your image here
          </p>
          <p className="mt-1 text-xs text-[#6B7770]">or browse files from your device</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
            className="mt-4"
          >
            Browse Images
          </Button>
          <p className="mt-3 text-xs text-[#738078]">
            Supported formats: JPG, JPEG, PNG and WEBP (max 5 MB)
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E2E9E4] bg-white">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF3F0]">
            <img
              src={previewUrl}
              alt={fileName || 'Uploaded animal preview'}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-3 border-t border-[#E2E9E4] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#26352E]">
                {fileName || 'animal-photograph.jpg'}
              </p>
              {fileSize ? (
                <p className="text-xs text-[#6B7770]">{formatFileSize(fileSize)}</p>
              ) : (
                <p className="text-xs text-[#6B7770]">Ready for AI animal-presence validation</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
                onClick={() => inputRef.current?.click()}
              >
                Replace
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-[#DC4545] hover:bg-[#FCEEEE] hover:text-[#B53131]"
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                onClick={() => {
                  setLocalError(null);
                  onRemove();
                }}
              >
                Remove
              </Button>
            </div>
          </div>
        </div>
      )}

      {displayError && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#DC4545]" role="alert">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{displayError}</span>
        </p>
      )}
      {helperNote && (
        <p className="text-xs text-[#6B7770]">{helperNote}</p>
      )}
    </div>
  );
};
