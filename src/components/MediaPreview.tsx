import React from 'react';
import { X, Image as ImageIcon, Music, Video } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MediaPreviewProps {
  file: File;
  type: 'image' | 'audio' | 'video';
  onRemove: () => void;
}

export function MediaPreview({ file, type, onRemove }: MediaPreviewProps) {
  const [preview, setPreview] = React.useState<string>('');

  React.useEffect(() => {
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [file]);

  return (
    <div className="relative inline-block bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-2">
      <Button
        onClick={onRemove}
        variant="ghost"
        size="icon"
        className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-500 hover:bg-red-600 text-white z-10"
      >
        <X className="w-4 h-4" />
      </Button>

      {type === 'image' && preview && (
        <div className="relative w-32 h-32">
          <ImageWithFallback
            src={preview}
            alt="Preview"
            className="w-full h-full object-cover rounded"
          />
        </div>
      )}

      {type === 'audio' && (
        <div className="flex items-center gap-3 p-3 min-w-[200px]">
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <Music className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate dark:text-white">{file.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        </div>
      )}

      {type === 'video' && preview && (
        <div className="relative w-48 h-32">
          <video
            src={preview}
            className="w-full h-full object-cover rounded"
            muted
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded">
            <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
              <Video className="w-5 h-5 text-gray-800" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
