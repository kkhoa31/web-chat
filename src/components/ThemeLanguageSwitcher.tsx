import React from "react";
import { Moon, Sun, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { useTheme } from "../lib/contexts/ThemeContext";
import { useLanguage, Language } from "../lib/contexts/LanguageContext";
import { useTranslation } from "../lib/translations";

export function ThemeLanguageSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const t = useTranslation(language);

  return (
    <div className="flex items-center gap-2">
      {/* Language Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
          >
            <Globe className="w-5 h-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem
            onClick={() => setLanguage("en")}
            className={
              language === "en" ? "bg-blue-50 dark:bg-blue-950" : ""
            }
          >
            <span className="flex items-center gap-2">
              <span>🇺🇸</span>
              <span>English</span>
            </span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setLanguage("zh")}
            className={
              language === "zh" ? "bg-blue-50 dark:bg-blue-950" : ""
            }
          >
            <span className="flex items-center gap-2">
              <span>🇨🇳</span>
              <span>中文</span>
            </span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setLanguage("vi")}
            className={
              language === "vi" ? "bg-blue-50 dark:bg-blue-950" : ""
            }
          >
            <span className="flex items-center gap-2">
              <span>🇻🇳</span>
              <span>Tiếng Việt</span>
            </span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Theme Switcher */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        className="rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
      >
        {theme === "light" ? (
          <Moon className="w-5 h-5" />
        ) : (
          <Sun className="w-5 h-5" />
        )}
      </Button>
    </div>
  );
}
