import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ChevronLeft, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AddCategoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBack: () => void;
  onAdd: (name: string, color: string) => void;
}

const COLORS = [
  '#EF4444', // red
  '#EC4899', // pink
  '#F97316', // orange
  '#EAB308', // yellow
  '#22C55E', // green
  '#14B8A6', // teal
  '#3B82F6', // blue
  '#A855F7', // purple
];

export function AddCategoryModal({ 
  open, 
  onOpenChange, 
  onBack,
  onAdd 
}: AddCategoryModalProps) {
  
  const { t } = useTranslation("auth");
  const [categoryName, setCategoryName] = useState('');
  const [selectedColor, setSelectedColor] = useState<string>(COLORS[0]!);

  const handleAdd = () => {
    if (categoryName.trim() && selectedColor) {
      onAdd(categoryName, selectedColor);
      setCategoryName('');
      setSelectedColor(COLORS[0]!);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] dark:bg-gray-900 dark:border-gray-700">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 dark:ring-offset-gray-950"
            >
              <ChevronLeft className="h-5 w-5 dark:text-gray-400" />
            </button>
            <DialogTitle className="dark:text-white">{t("addCategory", "addCategory")}</DialogTitle>
          </div>
          <DialogDescription className="sr-only">
            Create a new category for organizing your contacts
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Category Name */}
          <div className="space-y-2">
            <label className="text-sm dark:text-white">
              {t("categoryName", "categoryName")}
            </label>
            <div className="relative">
              <Input
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder={t("enterCategoryName", "Enter category name")}
                className="pr-12 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              />
              <div
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full"
                style={{ backgroundColor: selectedColor }}
              />
            </div>
          </div>

          {/* Color Picker */}
          <div className="space-y-2">
            <label className="text-sm dark:text-white">
              {t("tagColor", "tagColor")}
            </label>
            <div className="flex gap-2">
              {COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform hover:scale-110"
                  style={{ backgroundColor: color }}
                >
                  {selectedColor === color && (
                    <Check className="w-5 h-5 text-white" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Assigned Chats */}
          <div className="space-y-2">
            <label className="text-sm dark:text-white">
              {t("assignedChats", "assignedChats")}
            </label>
            <Button
              variant="ghost"
              className="w-full text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            >
              + {t("addChat", "addChat")}
            </Button>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="ghost"
            onClick={() => {
              onOpenChange(false);
              onBack();
            }}
            className="dark:text-gray-400 dark:hover:bg-gray-800"
          >
            {t("cancel", "cancel")}
          </Button>
          <Button
            onClick={handleAdd}
            disabled={!categoryName.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {t("addCategory", "addCategory")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
