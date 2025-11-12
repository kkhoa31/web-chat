import React, { useState, useMemo } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  MessageCircle,
  UserPlus,
  Users,
  X,
  Check,
  Clock,
  ArrowUpDown,
} from "lucide-react";
import { useLanguage } from "../lib/contexts/LanguageContext";
import { useTranslation } from "../lib/translations";
import {
  mockFriendRequests,
  mockContacts,
} from "../lib/mockData";
import { UserInfoModal } from "./UserInfoModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface FriendRequestsViewProps {
  onShowProfile?: (userId: string) => void;
}

type SortOrder = "newToOld" | "oldToNew";

export function FriendRequestsView({
  onShowProfile,
}: FriendRequestsViewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [receivedRequests, setReceivedRequests] = useState(
    mockFriendRequests.received,
  );
  const [sentRequests, setSentRequests] = useState(
    mockFriendRequests.sent,
  );
  const [showAllReceived, setShowAllReceived] = useState(false);
  const [showAllSent, setShowAllSent] = useState(false);
  const [receivedSort, setReceivedSort] =
    useState<SortOrder>("newToOld");
  const [sentSort, setSentSort] =
    useState<SortOrder>("newToOld");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showUserModal, setShowUserModal] = useState(false);

  const handleAccept = (requestId: string) => {
    setReceivedRequests(
      receivedRequests.filter((req) => req.id !== requestId),
    );
  };

  const handleDecline = (requestId: string) => {
    setReceivedRequests(
      receivedRequests.filter((req) => req.id !== requestId),
    );
  };

  const handleWithdraw = (requestId: string) => {
    setSentRequests(
      sentRequests.filter((req) => req.id !== requestId),
    );
  };

  const handleCardClick = (
    request: any,
    event: React.MouseEvent,
  ) => {
    // Don't trigger if clicking on a button
    const target = event.target as HTMLElement;
    if (target.closest("button")) {
      return;
    }

    // Show user info modal
    setSelectedUser({
      requestId: request.id,
      id: request.userId,
      name: request.name,
      avatar: request.avatar,
      banner:
        "https://images.unsplash.com/photo-1557683316-973673baf926?w=800",
      bio:
        request.message ||
        "Em chào anh a. Em bên phòng dịch vụ liên kết với thẻ tín dụng ngân hàng Shinhanbank a.",
      phone: request.phone,
      joinDate: "27/03/2025",
      photos: [
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
        "https://images.unsplash.com/photo-1601783226960-ca6f92b97838?w=400",
        "https://images.unsplash.com/photo-1692933216024-8de20c41321a?w=400",
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
      ],
      isRequest: true,
    });
    setShowUserModal(true);
  };

  // Sort received requests
  const sortedReceivedRequests = useMemo(() => {
    const sorted = [...receivedRequests].sort((a, b) => {
      // Simple date comparison based on date string
      const dateA = a.date;
      const dateB = b.date;

      if (receivedSort === "newToOld") {
        return dateB.localeCompare(dateA);
      } else {
        return dateA.localeCompare(dateB);
      }
    });
    return sorted;
  }, [receivedRequests, receivedSort]);

  // Sort sent requests
  const sortedSentRequests = useMemo(() => {
    const sorted = [...sentRequests].sort((a, b) => {
      const dateA = a.date;
      const dateB = b.date;

      if (sentSort === "newToOld") {
        return dateB.localeCompare(dateA);
      } else {
        return dateA.localeCompare(dateB);
      }
    });
    return sorted;
  }, [sentRequests, sentSort]);

  const displayedReceivedRequests = showAllReceived
    ? sortedReceivedRequests
    : sortedReceivedRequests.slice(0, 3);
  const displayedSentRequests = showAllSent
    ? sortedSentRequests
    : sortedSentRequests.slice(0, 3);

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="shrink-0 p-4 md:p-6 border-b dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="dark:text-white mb-1">
              {t.friendRequests}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {receivedRequests.length + sentRequests.length}{" "}
              {language === "en"
                ? "pending requests"
                : language === "zh"
                  ? "个待处理请求"
                  : "lời mời đang chờ"}
            </p>
          </div>
          <UserPlus className="w-6 h-6 text-gray-400 dark:text-gray-500" />
        </div>
      </div>

      {/* Content - Grid Layout */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent">
        <div className="h-full p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            {/* Received Requests Column */}
            <div className="flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-4 shrink-0 gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="dark:text-white">
                    {t.receivedRequests}
                  </h3>
                  {receivedRequests.length > 0 && (
                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 border-0">
                      {receivedRequests.length}
                    </Badge>
                  )}
                </div>

                {/* Sort Dropdown */}
                <Select
                  value={receivedSort}
                  onValueChange={(value) =>
                    setReceivedSort(value as SortOrder)
                  }
                >
                  <SelectTrigger className="w-[140px] h-8 text-xs dark:bg-gray-800 dark:border-gray-700">
                    <ArrowUpDown className="w-3 h-3 mr-1" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      value="newToOld"
                      className="text-xs"
                    >
                      {t.sortNewToOld}
                    </SelectItem>
                    <SelectItem
                      value="oldToNew"
                      className="text-xs"
                    >
                      {t.sortOldToNew}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent pr-2">
                {receivedRequests.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                      <UserPlus className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t.noReceivedRequests}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 pb-2">
                    {displayedReceivedRequests.map(
                      (request) => (
                        <div
                          key={request.id}
                          onClick={(e) =>
                            handleCardClick(request, e)
                          }
                          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-700 transition-colors cursor-pointer"
                        >
                          <div className="flex gap-3">
                            {/* Avatar */}
                            <div className="shrink-0">
                              <Avatar className="w-12 h-12">
                                <AvatarImage
                                  src={request.avatar}
                                />
                                <AvatarFallback className="bg-blue-600 text-white">
                                  {request.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")
                                    .slice(0, 2)}
                                </AvatarFallback>
                              </Avatar>
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div>
                                  <h4 className="dark:text-white mb-0.5">
                                    {request.name}
                                  </h4>
                                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                    <Clock className="w-3 h-3" />
                                    <span>{request.date}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Message - Scrollable */}
                              {request.message && (
                                <div className="mb-3 p-2.5 bg-gray-50 dark:bg-gray-900 rounded text-sm text-gray-700 dark:text-gray-300 max-h-20 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent">
                                  {request.message}
                                </div>
                              )}

                              {/* Action Buttons */}
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDecline(request.id);
                                  }}
                                  className="flex-1 h-8 dark:bg-gray-900 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                                >
                                  <X className="w-3.5 h-3.5 mr-1.5" />
                                  {t.decline}
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleAccept(request.id);
                                  }}
                                  className="flex-1 h-8 bg-blue-600 hover:bg-blue-700 text-white border-0"
                                >
                                  <Check className="w-3.5 h-3.5 mr-1.5" />
                                  {t.accept}
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ),
                    )}

                    {/* Load More Button for Received */}
                    {receivedRequests.length > 3 &&
                      !showAllReceived && (
                        <Button
                          variant="outline"
                          className="w-full dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                          onClick={() =>
                            setShowAllReceived(true)
                          }
                        >
                          {t.loadMore} (
                          {receivedRequests.length - 3})
                        </Button>
                      )}
                  </div>
                )}
              </div>
            </div>

            {/* Sent Requests Column */}
            <div className="flex flex-col min-h-0">
              <div className="flex items-center justify-between mb-4 shrink-0 gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="dark:text-white">
                    {t.sentRequests}
                  </h3>
                  {sentRequests.length > 0 && (
                    <Badge
                      variant="secondary"
                      className="dark:bg-gray-800 dark:text-gray-400 border dark:border-gray-700"
                    >
                      {sentRequests.length}
                    </Badge>
                  )}
                </div>

                {/* Sort Dropdown */}
                <Select
                  value={sentSort}
                  onValueChange={(value) =>
                    setSentSort(value as SortOrder)
                  }
                >
                  <SelectTrigger className="w-[140px] h-8 text-xs dark:bg-gray-800 dark:border-gray-700">
                    <ArrowUpDown className="w-3 h-3 mr-1" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      value="newToOld"
                      className="text-xs"
                    >
                      {t.sortNewToOld}
                    </SelectItem>
                    <SelectItem
                      value="oldToNew"
                      className="text-xs"
                    >
                      {t.sortOldToNew}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent pr-2">
                {sentRequests.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                      <Users className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {t.noSentRequests}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 pb-2">
                    {displayedSentRequests.map((request) => (
                      <div
                        key={request.id}
                        onClick={(e) =>
                          handleCardClick(request, e)
                        }
                        className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3.5 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          {/* Avatar */}
                          <div className="shrink-0">
                            <Avatar className="w-10 h-10">
                              <AvatarImage
                                src={request.avatar}
                              />
                              <AvatarFallback className="bg-gray-400 text-white">
                                {request.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")
                                  .slice(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <h4 className="dark:text-white mb-0.5 truncate">
                              {request.name}
                            </h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {request.status}
                            </p>
                          </div>

                          {/* Withdraw Button */}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleWithdraw(request.id);
                            }}
                            className="shrink-0 h-8 text-xs text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950"
                          >
                            {t.withdraw}
                          </Button>
                        </div>
                      </div>
                    ))}

                    {/* Load More Button for Sent */}
                    {sentRequests.length > 3 &&
                      !showAllSent && (
                        <Button
                          variant="outline"
                          className="w-full dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700"
                          onClick={() => setShowAllSent(true)}
                        >
                          {t.loadMore} (
                          {sentRequests.length - 3})
                        </Button>
                      )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Info Modal */}
      {selectedUser && (
        <UserInfoModal
          open={showUserModal}
          onOpenChange={setShowUserModal}
          user={selectedUser}
          onAccept={() => {
            handleAccept(selectedUser.requestId);
            setShowUserModal(false);
          }}
          onDecline={() => {
            handleDecline(selectedUser.requestId);
            setShowUserModal(false);
          }}
        />
      )}
    </div>
  );
}