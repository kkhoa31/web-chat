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
} from './ui/dropdown-menu';
import { Search, ChevronDown, Filter, MoreVertical, Check, Info, Tag, Edit, Ban, UserMinus, ChevronRight, Settings } from 'lucide-react';
import { useLanguage } from '../lib/contexts/LanguageContext';
import { useTranslation } from '../lib/translations';
import { UserStatus } from './UserStatus';
import { mockContacts, mockCategories } from '../lib/mockData';
import { ManageCategoriesModal } from './ManageCategoriesModal';
import { AddCategoryModal } from './AddCategoryModal';

type SortType = 'az' | 'za';
type FilterType = 'all' | string; // 'all' or category id

interface FriendsListViewProps {
  onChatWithFriend?: (friendId: string) => void;
}

export function FriendsListView({ onChatWithFriend }: FriendsListViewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortType, setSortType] = useState<SortType>('az');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [showManageCategories, setShowManageCategories] = useState(false);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [categories, setCategories] = useState(mockCategories);

  // Convert mockContacts object to array
  const friendsList = Object.values(mockContacts);
  const totalFriends = friendsList.length;

  // Filter and sort friends
  const filteredFriends = friendsList
    .filter((friend) => 
      friend.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === 'az') {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });

  // Group by first letter
  const groupedFriends = filteredFriends.reduce((acc, friend) => {
    const firstLetter = friend.name[0].toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(friend);
    return acc;
  }, {} as Record<string, typeof friendsList>);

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
      id: `cat${categories.length + 1}`,
      name,
      color,
    };
    setCategories([...categories, newCategory]);
    setShowAddCategory(false);
    setShowManageCategories(true);
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="shrink-0 p-4 md:p-6 border-b dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="dark:text-white">{t.friendsList}</h2>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t.friends} ({totalFriends})
        </p>
      </div>

      {/* Search and Filters */}
      <div className="shrink-0 p-4 space-y-3 border-b dark:border-gray-700">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.search}
            className="pl-10 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
          />
        </div>

        {/* Sort and Filter */}
        <div className="flex gap-2">
          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex-1 justify-between dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-700"
              >
                <span className="text-sm">
                  {sortType === 'az' ? t.sortAZ : t.sortZA}
                </span>
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px] dark:bg-gray-800 dark:border-gray-700">
              <DropdownMenuItem
                onClick={() => setSortType('az')}
                className="dark:hover:bg-gray-700 dark:text-white"
              >
                <div className="flex items-center justify-between w-full">
                  <span>{t.sortAZ}</span>
                  {sortType === 'az' && <Check className="w-4 h-4" />}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortType('za')}
                className="dark:hover:bg-gray-700 dark:text-white"
              >
                <div className="flex items-center justify-between w-full">
                  <span>{t.sortZA}</span>
                  {sortType === 'za' && <Check className="w-4 h-4" />}
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Filter Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex-1 justify-between dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <span className="text-sm">{t.filter}</span>
                </div>
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[220px] dark:bg-gray-800 dark:border-gray-700">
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

      {/* Friends List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {filteredFriends.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-center">
              {searchQuery ? 'Không tìm thấy kết quả' : t.noFriends}
            </p>
          </div>
        ) : (
          <div className="p-4">
            {Object.keys(groupedFriends).sort().map((letter) => (
              <div key={letter} className="mb-6">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2 px-2">
                  {letter}
                </div>
                <div className="space-y-1">
                  {groupedFriends[letter].map((friend) => (
                    <div
                      key={friend.id}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer group"
                      onClick={() => onChatWithFriend?.(friend.id)}
                    >
                      <div className="relative shrink-0">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={friend.avatar} />
                          <AvatarFallback>
                            {friend.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute bottom-0 right-0">
                          <UserStatus status={friend.status} size="sm" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="truncate dark:text-white">{friend.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                          {friend.role}
                        </p>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <MoreVertical className="w-5 h-5 text-gray-400" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[200px] dark:bg-gray-800 dark:border-gray-700">
                          <DropdownMenuItem className="dark:hover:bg-gray-700 dark:text-white">
                            <Info className="w-4 h-4 mr-2" />
                            {t.viewInfo}
                          </DropdownMenuItem>
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <div className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white">
                                <Tag className="w-4 h-4 mr-2" />
                                <span className="flex-1">{t.categorize}</span>
                                <ChevronRight className="w-4 h-4 ml-2" />
                              </div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent 
                              side="right" 
                              className="w-[180px] dark:bg-gray-800 dark:border-gray-700"
                            >
                              {categories.map((category) => (
                                <DropdownMenuItem
                                  key={category.id}
                                  className="dark:hover:bg-gray-700 dark:text-white"
                                >
                                  <div
                                    className="w-3 h-3 rounded-full mr-2"
                                    style={{ backgroundColor: category.color }}
                                  />
                                  {category.name}
                                </DropdownMenuItem>
                              ))}
                              <DropdownMenuSeparator className="dark:bg-gray-700" />
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenManageCategories();
                                }}
                                className="dark:hover:bg-gray-700 text-blue-600 dark:text-blue-400"
                              >
                                <Settings className="w-4 h-4 mr-2" />
                                {t.manageCategories}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>

                          <DropdownMenuItem className="dark:hover:bg-gray-700 dark:text-white">
                            <Edit className="w-4 h-4 mr-2" />
                            {t.setNickname}
                          </DropdownMenuItem>

                          <DropdownMenuSeparator className="dark:bg-gray-700" />

                          <DropdownMenuItem className="dark:hover:bg-gray-700 dark:text-white">
                            <Ban className="w-4 h-4 mr-2" />
                            {t.blockUser}
                          </DropdownMenuItem>

                          <DropdownMenuItem className="dark:hover:bg-gray-700 text-red-600 dark:text-red-400">
                            <UserMinus className="w-4 h-4 mr-2" />
                            {t.unfriend}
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

      {/* Modals */}
      <ManageCategoriesModal
        open={showManageCategories}
        onOpenChange={setShowManageCategories}
        categories={categories}
        onAddCategory={handleAddCategory}
      />

      <AddCategoryModal
        open={showAddCategory}
        onOpenChange={(open) => {
          setShowAddCategory(open);
          if (!open) {
            setShowManageCategories(true);
          }
        }}
        onBack={handleBackToManage}
        onAdd={handleAddNewCategory}
      />
    </div>
  );
}
