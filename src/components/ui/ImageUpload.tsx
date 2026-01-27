import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  label: string;
  value?: File | string;
  onChange: (file: File | null) => void;
  accept?: string;
}

export default function ImageUpload({
  label,
  value,
  onChange,
  accept = 'image/png, image/jpg, image/jpeg',
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = () => {
    onChange(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const currentPreview = preview || (typeof value === 'string' ? value : null);

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
        id={`file-upload-${label}`}
      />

      {currentPreview ? (
        <div className="relative group">
          <div className="w-full h-48 rounded-lg overflow-hidden bg-[#0a0f14] border border-gray-700">
            <img
              src={currentPreview}
              alt={label}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-red-600 hover:bg-red-700 rounded-full transition-colors opacity-0 group-hover:opacity-100"
          >
            <X size={16} className="text-white" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={`file-upload-${label}`}
          className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-700 rounded-lg cursor-pointer hover:border-teal-500 transition-colors bg-[#0a0f14]"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center mb-3">
              <Upload size={24} className="text-gray-400" />
            </div>
            <p className="mb-2 text-sm text-gray-400">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">
              {accept.split(', ').map(type => type.split('/')[1].toUpperCase()).join(', ')}
            </p>
          </div>
        </label>
      )}
    </div>
  );
}
