import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge as _Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Calendar as CalendarComponent } from './ui/calendar';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Video,
  MapPin,
  Users,
  Clock,
  MoreHorizontal,
  Filter,
  X
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { useTranslation } from 'react-i18next';

interface Event {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  type: string;
  color: string;
  attendees: Array<{ name: string; avatar: string }>;
  location: string;
  isOnline: boolean;
  description?: string;
}

export function CalendarView() {
  const { t } = useTranslation();
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 0, 21));
  const [view, setView] = useState<'month' | 'week' | 'day'>('week');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const events: Event[] = [
    {
      id: '1',
      title: 'Team Standup',
      startTime: '09:00',
      endTime: '09:30',
      type: 'meeting',
      color: 'bg-blue-500',
      attendees: [
        { name: 'Florencio Dorrance', avatar: '' },
        { name: 'Benny Spanbauer', avatar: '' },
        { name: 'Lavern Laboy', avatar: '' },
      ],
      location: 'Conference Room A',
      isOnline: false,
      description: 'Daily team sync to discuss progress and blockers',
    },
    {
      id: '2',
      title: 'Product Design Review',
      startTime: '10:00',
      endTime: '11:30',
      type: 'review',
      color: 'bg-purple-500',
      attendees: [
        { name: 'Alfonzo Schuessler', avatar: '' },
        { name: 'Jamel Eusebio', avatar: '' },
      ],
      location: 'Zoom Meeting',
      isOnline: true,
      description: 'Review the new design system and component library',
    },
    {
      id: '3',
      title: 'Client Presentation',
      startTime: '14:00',
      endTime: '15:30',
      type: 'presentation',
      color: 'bg-red-500',
      attendees: [
        { name: 'Titus Kitamura', avatar: '' },
        { name: 'Geoffrey Mott', avatar: '' },
        { name: 'Daryl Nehls', avatar: '' },
      ],
      location: 'Google Meet',
      isOnline: true,
      description: 'Q4 results and 2025 roadmap presentation',
    },
    {
      id: '4',
      title: 'Team Sync',
      startTime: '16:00',
      endTime: '16:30',
      type: 'sync',
      color: 'bg-orange-500',
      attendees: [
        { name: 'Florencio Dorrance', avatar: '' },
        { name: 'Lavern Laboy', avatar: '' },
      ],
      location: 'Conference Room B',
      isOnline: false,
      description: 'Weekly team synchronization meeting',
    },
  ];

  const hours = Array.from({ length: 14 }, (_, i) => i + 8); // 8 AM to 9 PM
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  const getEventPosition = (startTime: string) => {
    const [hour = 0, minute = 0] = startTime.split(':').map(Number);
    return ((hour - 8) * 60 + minute) / 60;
  };

  const getEventHeight = (startTime: string, endTime: string) => {
    const [startHour = 0, startMinute = 0] = startTime.split(':').map(Number);
    const [endHour = 0, endMinute = 0] = endTime.split(':').map(Number);
    const duration = (endHour * 60 + endMinute) - (startHour * 60 + startMinute);
    return duration / 60;
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 border-b dark:border-gray-700 p-4 lg:p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl lg:text-3xl dark:text-white">{t('calendar:title')}</h1>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">{t('calendar:newEvent')}</span>
            </Button>
          </div>
          
          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-9 w-9">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">{t('calendar:today')}</Button>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <ChevronRight className="w-4 h-4" />
              </Button>
              <span className="ml-2 dark:text-white">
                {date?.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <Button
                  variant={view === 'month' ? 'secondary' : 'ghost'}
                  size="sm"
                  className={`h-8 ${view === 'month' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'dark:hover:bg-gray-700'}`}
                  onClick={() => setView('month')}
                >
                  {t('calendar:month')}
                </Button>
                <Button
                  variant={view === 'week' ? 'secondary' : 'ghost'}
                  size="sm"
                  className={`h-8 ${view === 'week' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'dark:hover:bg-gray-700'}`}
                  onClick={() => setView('week')}
                >
                  {t('calendar:week')}
                </Button>
                <Button
                  variant={view === 'day' ? 'secondary' : 'ghost'}
                  size="sm"
                  className={`h-8 ${view === 'day' ? 'bg-white dark:bg-gray-700 shadow-sm' : 'dark:hover:bg-gray-700'}`}
                  onClick={() => setView('day')}
                >
                  {t('calendar:day')}
                </Button>
              </div>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full flex flex-col lg:flex-row gap-4 p-4 lg:p-6">
          {/* Mini Calendar */}
          <Card className="lg:w-80 shrink-0 bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl border-gray-200/50 dark:border-gray-700/50">
            <CardContent className="p-4">
              <CalendarComponent
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
              />
              
              {/* Upcoming Events Summary */}
              <div className="mt-4 pt-4 border-t dark:border-gray-700 space-y-2">
                <h4 className="text-sm mb-3 dark:text-white">{t('calendar:upcoming')}</h4>
                {events.slice(0, 3).map((event) => (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className="w-full text-left p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-2 h-2 rounded-full ${event.color}`} />
                      <span className="text-sm truncate dark:text-white">{event.title}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400 ml-4">
                      <Clock className="w-3 h-3" />
                      <span>{event.startTime} - {event.endTime}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Main Calendar View */}
          <Card className="flex-1 overflow-hidden flex flex-col bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl border-gray-200/50 dark:border-gray-700/50">
            <CardHeader className="border-b dark:border-gray-700">
              <CardTitle className="text-lg dark:text-white">
                {view === 'week' && t('calendar:weekView')}
                {view === 'day' && t('calendar:dayView')}
                {view === 'month' && t('calendar:monthView')}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto p-0">
              {view === 'week' && (
                <div className="min-w-[600px]">
                  {/* Week Header */}
                  <div className="grid grid-cols-[60px_repeat(5,1fr)] border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                    <div className="border-r dark:border-gray-700" />
                    {weekDays.map((day, _idx) => (
                      <div key={day} className="p-3 text-center border-r dark:border-gray-700">
                        <div className="text-xs text-gray-600 dark:text-gray-400">{day}</div>
                        <div className={`text-lg mt-1 ${_idx === 1 ? 'text-blue-600' : 'dark:text-white'}`}>
                          {17 + _idx}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Timeline */}
                  <div className="relative">
                    {hours.map((hour, _idx) => (
                      <div key={hour} className="grid grid-cols-[60px_repeat(5,1fr)] border-b dark:border-gray-700 h-16">
                        <div className="border-r dark:border-gray-700 p-2 text-xs text-gray-600 dark:text-gray-400 text-right pr-3">
                          {hour.toString().padStart(2, '0')}:00
                        </div>
                        {weekDays.map((day) => (
                          <div key={day} className="border-r dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors" />
                        ))}
                      </div>
                    ))}

                    {/* Events Overlay - Show on Wednesday (index 2) */}
                    <div className="absolute top-0 left-[60px] w-[calc((100%-60px)/5)] ml-[calc(2*(100%-60px)/5)]">
                      {events.map((event) => {
                        const top = getEventPosition(event.startTime);
                        const height = getEventHeight(event.startTime, event.endTime);
                        
                        return (
                          <button
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={`absolute left-1 right-1 ${event.color} text-white rounded-lg p-2 shadow-md hover:shadow-lg transition-all cursor-pointer text-left`}
                            style={{
                              top: `${top * 4}rem`,
                              height: `${height * 4}rem`,
                            }}
                          >
                            <div className="text-sm truncate">{event.title}</div>
                            <div className="text-xs opacity-90 mt-1">
                              {event.startTime} - {event.endTime}
                            </div>
                            {event.isOnline && (
                              <div className="flex items-center gap-1 text-xs opacity-90 mt-1">
                                <Video className="w-3 h-3" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {view === 'day' && (
                <div className="min-w-[400px]">
                  {/* Day Header */}
                  <div className="grid grid-cols-[80px_1fr] border-b bg-gray-50 sticky top-0 z-10">
                    <div className="border-r" />
                    <div className="p-4">
                      <div className="text-sm text-gray-600">Wednesday</div>
                      <div className="text-2xl mt-1 text-blue-600">21</div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="relative">
                    {hours.map((hour) => (
                      <div key={hour} className="grid grid-cols-[80px_1fr] border-b h-20">
                        <div className="border-r p-3 text-sm text-gray-600 text-right pr-4">
                          {hour.toString().padStart(2, '0')}:00
                        </div>
                        <div className="hover:bg-gray-50 cursor-pointer transition-colors" />
                      </div>
                    ))}

                    {/* Events Overlay */}
                    <div className="absolute top-0 left-20 right-0">
                      {events.map((event) => {
                        const top = getEventPosition(event.startTime);
                        const height = getEventHeight(event.startTime, event.endTime);
                        
                        return (
                          <button
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={`absolute left-2 right-2 ${event.color} text-white rounded-lg p-3 shadow-md hover:shadow-lg transition-all cursor-pointer text-left`}
                            style={{
                              top: `${top * 5}rem`,
                              height: `${height * 5}rem`,
                            }}
                          >
                            <div className="truncate mb-1">{event.title}</div>
                            <div className="text-sm opacity-90 mb-2">
                              {event.startTime} - {event.endTime}
                            </div>
                            <div className="flex items-center gap-2 text-sm opacity-90">
                              {event.isOnline ? (
                                <><Video className="w-4 h-4" /> {event.location}</>
                              ) : (
                                <><MapPin className="w-4 h-4" /> {event.location}</>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Event Detail Dialog */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <DialogTitle className="text-xl mb-2">{selectedEvent?.title}</DialogTitle>
                <DialogDescription>
                  {selectedEvent?.description}
                </DialogDescription>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedEvent(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>

          {selectedEvent && (
            <div className="space-y-4 mt-4">
              {/* Time */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gray-600 mt-0.5" />
                <div>
                  <p className="text-sm">
                    {selectedEvent.startTime} - {selectedEvent.endTime}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {t('calendar:wednesday')}, January 21, 2025
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                {selectedEvent.isOnline ? (
                  <Video className="w-5 h-5 text-gray-600 mt-0.5" />
                ) : (
                  <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                )}
                <div>
                  <p className="text-sm">{selectedEvent.location}</p>
                  {selectedEvent.isOnline && (
                    <Button variant="link" className="h-auto p-0 text-blue-600 text-xs mt-1">
                      {t('calendar:joinMeeting')}
                    </Button>
                  )}
                </div>
              </div>

              {/* Attendees */}
              {selectedEvent.attendees.length > 0 && (
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-gray-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm mb-2">
                      {selectedEvent.attendees.length} {t('calendar:attendees')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedEvent.attendees.map((attendee, _idx) => (
                        <div key={_idx} className="flex items-center gap-2 bg-gray-50 rounded-full pl-1 pr-3 py-1">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={attendee.avatar} />
                            <AvatarFallback className="text-xs">
                              {attendee.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs">{attendee.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button className="flex-1">{t('calendar:editEvent')}</Button>
                <Button variant="outline">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
