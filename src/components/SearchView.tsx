import { useState, useEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import {
  Search,
  X,
  MessageCircle,
  Users,
  File,
  Clock,
  FileText,
  TrendingUp,
  Calendar,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useTranslation } from 'react-i18next';

interface SearchResult {
  id: string;
  type: 'message' | 'person' | 'file';
  title: string;
  subtitle?: string;
  content?: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export function SearchView() {
  const { t: _t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedFilter, setSelectedFilter] = useState('all');

  const recentSearches = [
    'design mockups',
    'Q4 report',
    'team meeting notes',
    'bug reports',
  ];

  const popularSearches = [
    { query: 'quarterly reports', count: 145, icon: FileText },
    { query: 'design reviews', count: 89, icon: MessageCircle },
    { query: 'team updates', count: 67, icon: Users },
    { query: 'project roadmap', count: 54, icon: Calendar },
  ];

  const allResults: SearchResult[] = [
    {
      id: '1',
      type: 'message',
      title: 'Florencio Dorrance',
      subtitle: 'Design Team',
      content: 'Hey, can you review the latest design mockups? I\'ve updated the color scheme based on the feedback.',
      timestamp: '2 hours ago',
      metadata: { badges: ['question'], avatar: '' },
    },
    {
      id: '2',
      type: 'message',
      title: 'Lavern Laboy',
      subtitle: 'Engineering',
      content: 'Found a critical bug in the authentication flow that needs immediate attention.',
      timestamp: '5 hours ago',
      metadata: { badges: ['bug'], avatar: '' },
    },
    {
      id: '3',
      type: 'person',
      title: 'Benny Spanbauer',
      subtitle: 'Area Sales Manager',
      content: 'Sales Department',
      timestamp: 'Online',
      metadata: { avatar: '', status: 'online' },
    },
    {
      id: '4',
      type: 'file',
      title: 'Product_Roadmap_2025.pdf',
      subtitle: 'Shared by Florencio Dorrance',
      content: 'PDF Document',
      timestamp: '3 days ago',
      metadata: { size: '2.5 MB', color: 'text-red-500 bg-red-50' },
    },
    {
      id: '5',
      type: 'message',
      title: 'Alfonzo Schuessler',
      subtitle: 'General',
      content: 'Meeting notes from yesterday are ready. Please review before our next sync.',
      timestamp: '1 day ago',
      metadata: { badges: [], avatar: '' },
    },
    {
      id: '6',
      type: 'file',
      title: 'Design_System_v2.fig',
      subtitle: 'Shared by Lavern Laboy',
      content: 'Figma File',
      timestamp: '1 week ago',
      metadata: { size: '8.3 MB', color: 'text-purple-500 bg-purple-50' },
    },
    {
      id: '7',
      type: 'person',
      title: 'Titus Kitamura',
      subtitle: 'Product Designer',
      content: 'Design Department',
      timestamp: 'Away',
      metadata: { avatar: '', status: 'away' },
    },
  ];

  // Simulate search with debounce
  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        const filtered = allResults.filter(result => {
          if (selectedFilter !== 'all' && result.type !== selectedFilter.replace('s', '')) {
            return false;
          }
          const searchLower = searchQuery.toLowerCase();
          return (
            result.title.toLowerCase().includes(searchLower) ||
            result.content?.toLowerCase().includes(searchLower) ||
            result.subtitle?.toLowerCase().includes(searchLower)
          );
        });
        setResults(filtered);
        setIsSearching(false);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setResults([]);
      setIsSearching(false);
      return undefined;
    }
  }, [searchQuery, selectedFilter, allResults]);

  const getFilteredCount = (type: string) => {
    if (type === 'all') return allResults.length;
    return allResults.filter(r => r.type === type.replace('s', '')).length;
  };

  const ResultCard = ({ result }: { result: SearchResult }) => {
    if (result.type === 'message') {
      return (
        <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl border-gray-200/50 dark:border-gray-700/50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Avatar className="w-10 h-10 shrink-0 ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
                <AvatarImage src={result.metadata?.['avatar'] as string} />
                <AvatarFallback className="bg-linear-to-br from-blue-500 to-purple-500 text-white">
                  {result.title.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="truncate dark:text-white">{result.title}</p>
                  <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{result.subtitle}</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 mb-2">{result.content}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs h-5">
                    <MessageCircle className="w-3 h-3 mr-1" />
                    Message
                  </Badge>
                  <span className="text-xs text-gray-500">{result.timestamp}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    if (result.type === 'person') {
      return (
        <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl border-gray-200/50 dark:border-gray-700/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
                <AvatarImage src={result.metadata?.['avatar'] as string} />
                <AvatarFallback className="bg-linear-to-br from-green-500 to-teal-500 text-white">
                  {result.title.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="truncate">{result.title}</p>
                  <ChevronRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-xs text-gray-600 mb-1">{result.subtitle}</p>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="secondary"
                    className={`text-xs h-5 ${
                      result.metadata?.['status'] === 'online'
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full mr-1 ${
                      result.metadata?.['status'] === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`} />
                    {result.timestamp}
                  </Badge>
                  <span className="text-xs text-gray-500">{result.content}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    if (result.type === 'file') {
      return (
        <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl border-gray-200/50 dark:border-gray-700/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${(result.metadata?.['color'] as string) || 'bg-blue-100'} group-hover:scale-110 transition-transform`}>
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="truncate dark:text-white">{result.title}</p>
                  <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mb-2">
                  <span>{result.content}</span>
                  <span>•</span>
                  <span>{result.metadata?.['size'] as string}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs h-5">
                    <File className="w-3 h-3 mr-1" />
                    File
                  </Badge>
                  <span className="text-xs text-gray-500">{result.subtitle}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    return null;
  };

  return (
    <div className="h-full flex flex-col bg-linear-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 shadow-sm">
        <div className="max-w-5xl mx-auto p-4 lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl dark:text-white">Search</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Find anything across your workspace</p>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search messages, people, files..."
                className="pl-12 pr-10 h-12 text-base border-2 focus:border-blue-500 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-lg"
                  onClick={() => setSearchQuery('')}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-32 h-12 border-2 rounded-xl shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                <SelectItem value="all">All Results</SelectItem>
                <SelectItem value="messages">Messages</SelectItem>
                <SelectItem value="people">People</SelectItem>
                <SelectItem value="files">Files</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filter Chips */}
          {searchQuery && (
            <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-2">
              <Button
                variant={selectedFilter === 'all' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full h-8 gap-1"
                onClick={() => setSelectedFilter('all')}
              >
                All
                <Badge variant="secondary" className="ml-1 bg-white/20 text-white">
                  {getFilteredCount('all')}
                </Badge>
              </Button>
              <Button
                variant={selectedFilter === 'messages' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full h-8 gap-1"
                onClick={() => setSelectedFilter('messages')}
              >
                <MessageCircle className="w-3 h-3" />
                Messages
                <Badge variant="secondary" className={selectedFilter === 'messages' ? 'bg-white/20 text-white' : 'bg-gray-100'}>
                  {getFilteredCount('messages')}
                </Badge>
              </Button>
              <Button
                variant={selectedFilter === 'people' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full h-8 gap-1"
                onClick={() => setSelectedFilter('people')}
              >
                <Users className="w-3 h-3" />
                People
                <Badge variant="secondary" className={selectedFilter === 'people' ? 'bg-white/20 text-white' : 'bg-gray-100'}>
                  {getFilteredCount('people')}
                </Badge>
              </Button>
              <Button
                variant={selectedFilter === 'files' ? 'default' : 'outline'}
                size="sm"
                className="rounded-full h-8 gap-1"
                onClick={() => setSelectedFilter('files')}
              >
                <File className="w-3 h-3" />
                Files
                <Badge variant="secondary" className={selectedFilter === 'files' ? 'bg-white/20 text-white' : 'bg-gray-100'}>
                  {getFilteredCount('files')}
                </Badge>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-4 lg:p-6">
          {searchQuery ? (
            <>
              {/* Results Header */}
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-600 dark:text-gray-400">
                  {isSearching ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                      Searching...
                    </span>
                  ) : (
                    <>
                      Found <span className="font-semibold text-gray-900 dark:text-white">{results.length}</span> results
                      {selectedFilter !== 'all' && (
                        <span className="text-gray-500 dark:text-gray-400"> in {selectedFilter}</span>
                      )}
                    </>
                  )}
                </p>
              </div>

              {/* Results */}
              {results.length > 0 ? (
                <div className="space-y-3">
                  {results.map((result) => (
                    <ResultCard key={result.id} result={result} />
                  ))}
                </div>
              ) : !isSearching ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                  </div>
                  <h3 className="text-lg mb-2 dark:text-white">No results found</h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                    Try different keywords or check your spelling
                  </p>
                </div>
              ) : null}
            </>
          ) : (
            /* Empty State */
            <div className="space-y-8 py-4">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <h3 className="dark:text-white">Recent Searches</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="rounded-full hover:bg-blue-50 dark:hover:bg-blue-950 hover:border-blue-200 dark:hover:border-blue-800 transition-colors dark:border-gray-700"
                        onClick={() => setSearchQuery(search)}
                      >
                        <Clock className="w-3 h-3 mr-2" />
                        {search}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <Separator className="dark:bg-gray-700" />

              {/* Popular Searches */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <h3 className="dark:text-white">Popular Searches</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {popularSearches.map((search, idx) => (
                    <Card
                      key={idx}
                      className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl border-gray-200/50 dark:border-gray-700/50"
                      onClick={() => setSearchQuery(search.query)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-linear-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <search.icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="truncate mb-1 dark:text-white">{search.query}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {search.count} results
                            </p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator className="dark:bg-gray-700" />

              {/* Tips */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  <h3 className="dark:text-white">Search Tips</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Card className="bg-linear-to-br from-blue-50/80 to-transparent/50 dark:from-blue-950/30 dark:to-transparent/20 border-blue-100/50 dark:border-blue-900/30 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <p className="text-sm mb-1 dark:text-white">Use quotes for exact phrases</p>
                      <code className="text-xs bg-white/90 dark:bg-gray-800/90 dark:text-gray-300 px-2 py-1 rounded border dark:border-gray-700">
                        "design system"
                      </code>
                    </CardContent>
                  </Card>
                  <Card className="bg-linear-to-br from-purple-50/80 to-transparent/50 dark:from-purple-950/30 dark:to-transparent/20 border-purple-100/50 dark:border-purple-900/30 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <p className="text-sm mb-1 dark:text-white">Filter by person</p>
                      <code className="text-xs bg-white/90 dark:bg-gray-800/90 dark:text-gray-300 px-2 py-1 rounded border dark:border-gray-700">
                        from:john
                      </code>
                    </CardContent>
                  </Card>
                  <Card className="bg-linear-to-br from-green-50/80 to-transparent/50 dark:from-green-950/30 dark:to-transparent/20 border-green-100/50 dark:border-green-900/30 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <p className="text-sm mb-1 dark:text-white">Search by date</p>
                      <code className="text-xs bg-white/90 dark:bg-gray-800/90 dark:text-gray-300 px-2 py-1 rounded border dark:border-gray-700">
                        after:2024-01-01
                      </code>
                    </CardContent>
                  </Card>
                  <Card className="bg-linear-to-br from-orange-50/80 to-transparent/50 dark:from-orange-950/30 dark:to-transparent/20 border-orange-100/50 dark:border-orange-900/30 backdrop-blur-sm">
                    <CardContent className="p-4">
                      <p className="text-sm mb-1 dark:text-white">Filter by file type</p>
                      <code className="text-xs bg-white/90 dark:bg-gray-800/90 dark:text-gray-300 px-2 py-1 rounded border dark:border-gray-700">
                        type:pdf
                      </code>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
