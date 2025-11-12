import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { GripVertical, X } from 'lucide-react';
import { useLanguage } from '../lib/contexts/LanguageContext';
import { useTranslation } from '../lib/translations';

interface Category {
  id: string;
  name: string;
  color: string;
}

interface ManageCategoriesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categories: Category[];
  onAddCategory: () => void;
}

export function ManageCategoriesModal({ 
  open, 
  onOpenChange, 
  categories,
  onAddCategory 
}: ManageCategoriesModalProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] dark:bg-gray-900 dark:border-gray-700">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="dark:text-white">{t.manageCategories}</DialogTitle>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 dark:ring-offset-gray-950"
            >
              <X className="h-4 w-4 dark:text-gray-400" />
            </button>
          </div>
          <DialogDescription className="sr-only">
            Manage your contact categories
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Danh sách thẻ phân loại
          </div>

          <div className="space-y-2">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <GripVertical className="w-5 h-5 text-gray-400 cursor-move shrink-0" />
                <div
                  className="w-4 h-4 rounded-full shrink-0"
                  style={{ backgroundColor: category.color }}
                />
                <span className="flex-1 dark:text-white">{category.name}</span>
              </div>
            ))}
          </div>

          <Button
            onClick={onAddCategory}
            variant="ghost"
            className="w-full text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
          >
            + {t.addCategory}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
