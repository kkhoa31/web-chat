import React, { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from './ui/dropdown-menu';
import { Search, ChevronDown, Filter, MoreVertical, Check, Info, Tag, Edit, Ban, UserMinus, ChevronRight, Settings, Users } from 'lucide-react';
import { useLanguage } from '../lib/contexts/LanguageContext';
import { useTranslation } from '../lib/translations';
import { mockGroups, mockGroupCategories } from '../lib/mockData';
import { ManageCategoriesModal } from './ManageCategoriesModal';
import { AddCategoryModal } from './AddCategoryModal';

type SortType = 'az' | 'za' | 'activityNewOld' | 'activityOldNew';
type FilterType = 'all' | 'myManagedGroups' | 'myManagedCommunities' | string; // string for category ids

interface GroupsListViewProps {
  onChatWithGroup?: (groupId: string) => void;
}

export function GroupsListView({ onChatWithGroup }: GroupsListViewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState<SortType>('activityNewOld');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [showManageCategories, setShowManageCategories] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [categories, setCategories] = useState(mockGroupCategories);

  // Convert mockGroups object to array
  const groupsList = Object.values(mockGroups);
  const totalGroups = groupsList.length;

  // Helper functions for category management
  const handleOpenManageCategories = () => {
    setShowManageCategories(true);
  };

  const handleAddCategory = () => {
    setShowManageCategories(false);
    setShowAddCategory(true);
  };

  const handleBackToManage = () => {
    setShowAddCategory(false);
    setShowManageCategories(true);
  };

  const handleAddNewCategory = (name: string, color: string) => {
    const newCategory = {
      id: `gcat${categories.length + 1}`,
      name,
      color,
    };
    setCategories([...categories, newCategory]);
    setShowAddCategory(false);
    setShowManageCategories(true);
  };

  // Get current filter display text
  const getFilterDisplayText = () => {
    if (filterType === 'all') return t.all;
    if (filterType === 'myManagedGroups') return t.myManagedGroups;
    if (filterType === 'myManagedCommunities') return t.myManagedCommunities;
    const category = categories.find((cat) => cat.id === filterType);
    return category ? category.name : t.all;
  };

  // Filter and sort groups
  const filteredGroups = groupsList
    .filter((group) => {
      // Search filter
      if (!group.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Category filter
      if (filterType === 'myManagedGroups') {
        return group.type === 'group' && group.isManaged;
      } else if (filterType === 'myManagedCommunities') {
        return group.type === 'community' && group.isManaged;
      } else if (filterType !== 'all') {
        // Category filter - would check if group has this category
        // For now, just show all since we don't have category assignment yet
        return true;
      }
      
      return true;
    })
    .sort((a, b) => {
      if (sortType === 'az') {
        return a.name.localeCompare(b.name);
      } else if (sortType === 'za') {
        return b.name.localeCompare(a.name);
      } else if (sortType === 'activityNewOld') {
        return b.lastActivity - a.lastActivity;
      } else {
        return a.lastActivity - b.lastActivity;
      }
    });

  // Group by first letter (only for A-Z sorting)
  const shouldGroupByLetter = sortType === 'az' || sortType === 'za';
  const groupedGroups = shouldGroupByLetter
    ? filteredGroups.reduce((acc, group) => {
        const firstLetter = group.name[0].toUpperCase();
        if (!acc[firstLetter]) {
          acc[firstLetter] = [];
        }
        acc[firstLetter].push(group);
        return acc;
      }, {} as Record<string, typeof groupsList>)
    : { '': filteredGroups };

  const formatLastActivity = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return t.justNow;
    if (minutes < 60) return `${minutes} ${t.minutesAgo}`;
    if (hours < 24) return `${hours} ${t.hoursAgo}`;
    if (days === 1) return t.yesterday;
    return `${days} ${t.daysAgo}`;
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="shrink-0 p-4 md:p-6 border-b dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="dark:text-white">{t.groupsList}</h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {totalGroups} {t.groupsList.toLowerCase()}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="shrink-0 p-4 border-b dark:border-gray-700 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder={`${t.search}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 dark:bg-gray-800 dark:border-gray-700"
          />
        </div>

        {/* Sort & Filter */}
        <div className="flex gap-2">
          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex-1 justify-between dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300"
              >
                <span className="flex items-center gap-2">
                  <span className="text-sm">
                    {sortType === 'az' && t.sortAZ}
                    {sortType === 'za' && t.sortZA}
                    {sortType === 'activityNewOld' && t.sortActivityNewOld}
                    {sortType === 'activityOldNew' && t.sortActivityOldNew}
                  </span>
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              <DropdownMenuItem onClick={() => setSortType('az')}>
                <span>{t.sortAZ}</span>
                {sortType === 'az' && <Check className="w-4 h-4 ml-auto" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortType('za')}>
                <span>{t.sortZA}</span>
                {sortType === 'za' && <Check className="w-4 h-4 ml-auto" />}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSortType('activityNewOld')}>
                <span>{t.sortActivityNewOld}</span>
                {sortType === 'activityNewOld' && <Check className="w-4 h-4 ml-auto" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortType('activityOldNew')}>
                <span>{t.sortActivityOldNew}</span>
                {sortType === 'activityOldNew' && <Check className="w-4 h-4 ml-auto" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex-1 justify-between dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300"
              >
                <span className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <span className="text-sm truncate">{getFilterDisplayText()}</span>
                </span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 dark:bg-gray-800 dark:border-gray-700">
              <DropdownMenuItem 
                onClick={() => setFilterType('all')}
                className="dark:hover:bg-gray-700 dark:text-white"
              >
                <div className="flex items-center justify-between w-full">
                  <span>{t.all}</span>
                  {filterType === 'all' && <Check className="w-4 h-4" />}
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="dark:bg-gray-700" />
              
              <DropdownMenuItem 
                onClick={() => setFilterType('myManagedGroups')}
                className="dark:hover:bg-gray-700 dark:text-white"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm">{t.myManagedGroups}</span>
                  {filterType === 'myManagedGroups' && <Check className="w-4 h-4" />}
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuItem 
                onClick={() => setFilterType('myManagedCommunities')}
                className="dark:hover:bg-gray-700 dark:text-white"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm">{t.myManagedCommunities}</span>
                  {filterType === 'myManagedCommunities' && <Check className="w-4 h-4" />}
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="dark:bg-gray-700" />
              
              <DropdownMenuItem
                className="dark:hover:bg-gray-700 dark:text-white cursor-default"
                onSelect={(e) => e.preventDefault()}
              >
                <div className="flex items-center justify-between w-full">
                  <span>{t.categories}</span>
                  <ChevronDown className="w-4 h-4 -rotate-90" />
                </div>
              </DropdownMenuItem>

              {categories.map((category) => (
                <DropdownMenuItem
                  key={category.id}
                  onClick={() => setFilterType(category.id)}
                  className="dark:hover:bg-gray-700 dark:text-white pl-6"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-sm">{category.name}</span>
                  </div>
                  {filterType === category.id && <Check className="w-4 h-4" />}
                </DropdownMenuItem>
              ))}

              <DropdownMenuSeparator className="dark:bg-gray-700" />

              <DropdownMenuItem
                onClick={handleOpenManageCategories}
                className="dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400"
              >
                {t.manageCategories}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Groups List */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredGroups.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="mb-2 dark:text-white">{t.noGroups}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t.startJoiningGroups}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.keys(groupedGroups).sort().map((letter) => (
              <div key={letter}>
                {shouldGroupByLetter && (
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2 px-2">
                    {letter}
                  </div>
                )}
                <div className="space-y-1">
                  {groupedGroups[letter].map((group) => (
                    <div
                      key={group.id}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer group"
                      onClick={() => onChatWithGroup?.(group.id)}
                    >
                      <div className="relative shrink-0">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={group.avatar} />
                          <AvatarFallback className="bg-blue-500 text-white">
                            {group.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        {group.type === 'community' && (
                          <div className="absolute bottom-0 right-0 w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
                            <Users className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="truncate dark:text-white">{group.name}</h4>
                          {group.isManaged && (
                            <Badge variant="secondary" className="text-xs bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                              {language === 'en' ? 'Manager' : language === 'zh' ? '管理员' : 'Quản lý'}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                          <span>{group.memberCount} {t.members}</span>
                          <span>•</span>
                          <span>{formatLastActivity(group.lastActivity)}</span>
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="dark:bg-gray-800 dark:border-gray-700">
                          <DropdownMenuItem className="dark:hover:bg-gray-700 dark:text-white">
                            <Info className="w-4 h-4 mr-2" />
                            <span>{t.viewInfo}</span>
                          </DropdownMenuItem>
                          
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger className="dark:hover:bg-gray-700 dark:text-white">
                              <Tag className="w-4 h-4 mr-2" />
                              <span>{t.categorize}</span>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuSubContent className="dark:bg-gray-800 dark:border-gray-700">
                              {categories.map((category) => (
                                <DropdownMenuItem
                                  key={category.id}
                                  className="dark:hover:bg-gray-700 dark:text-white"
                                >
                                  <div className="flex items-center gap-2">
                                    <div
                                      className="w-3 h-3 rounded-full"
                                      style={{ backgroundColor: category.color }}
                                    />
                                    <span>{category.name}</span>
                                  </div>
                                </DropdownMenuItem>
                              ))}
                              <DropdownMenuSeparator className="dark:bg-gray-700" />
                              <DropdownMenuItem
                                onClick={handleOpenManageCategories}
                                className="dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400"
                              >
                                <Settings className="w-4 h-4 mr-2" />
                                <span>{t.manageCategories}</span>
                              </DropdownMenuItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuSub>
                          
                          <DropdownMenuItem className="dark:hover:bg-gray-700 dark:text-white">
                            <Ban className="w-4 h-4 mr-2" />
                            <span>{language === 'en' ? 'Mute Notifications' : language === 'zh' ? '关闭通知' : 'Tắt thông báo'}</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="dark:bg-gray-700" />
                          <DropdownMenuItem className="text-red-600 dark:text-red-400 dark:hover:bg-gray-700">
                            <UserMinus className="w-4 h-4 mr-2" />
                            <span>{language === 'en' ? 'Leave Group' : language === 'zh' ? '退出群组' : 'Rời nhóm'}</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Manage Categories Modal */}
      {showManageCategories && (
        <ManageCategoriesModal
          isOpen={showManageCategories}
          onClose={() => setShowManageCategories(false)}
          categories={categories}
          onAddCategory={handleAddCategory}
          onDeleteCategory={(categoryId) => {
            setCategories(categories.filter((cat) => cat.id !== categoryId));
            if (filterType === categoryId) {
              setFilterType('all');
            }
          }}
          onUpdateCategory={(categoryId, updates) => {
            setCategories(
              categories.map((cat) =>
                cat.id === categoryId ? { ...cat, ...updates } : cat
              )
            );
          }}
        />
      )}

      {/* Add Category Modal */}
      {showAddCategory && (
        <AddCategoryModal
          isOpen={showAddCategory}
          onClose={() => setShowAddCategory(false)}
          onBack={handleBackToManage}
          onAddCategory={handleAddNewCategory}
        />
      )}
    </div>
  );
}
