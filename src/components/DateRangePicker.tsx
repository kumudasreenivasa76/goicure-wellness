import React, { useState, useRef, useEffect } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isBefore, isAfter, addDays, startOfWeek, endOfWeek, isWithinInterval, differenceInDays, addYears, subYears } from 'date-fns';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface DateRangePickerProps {
  checkIn?: Date | null;
  checkOut?: Date | null;
  onChange?: (dates: { checkIn: Date | null; checkOut: Date | null }) => void;
  minNights?: number;
  maxNights?: number;
  blockedDates?: Date[];
  locale?: string;
  className?: string;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function DateRangePicker({
  checkIn: controlledCheckIn,
  checkOut: controlledCheckOut,
  onChange,
  minNights = 1,
  maxNights,
  blockedDates = [],
  locale = 'en-GB',
  className
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [checkIn, setCheckIn] = useState<Date | null>(controlledCheckIn || null);
  const [checkOut, setCheckOut] = useState<Date | null>(controlledCheckOut || null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [focusedInput, setFocusedInput] = useState<'checkin' | 'checkout'>('checkin');
  const popoverRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Quick pick presets
  const quickPicks = [
    {
      label: 'Tonight',
      getValue: () => ({ checkIn: today, checkOut: addDays(today, 1) })
    },
    {
      label: 'This weekend',
      getValue: () => {
        const friday = addDays(today, (5 - today.getDay() + 7) % 7);
        return { checkIn: friday, checkOut: addDays(friday, 2) };
      }
    },
    {
      label: 'Next weekend',
      getValue: () => {
        const nextFriday = addDays(today, (5 - today.getDay() + 7) % 7 + 7);
        return { checkIn: nextFriday, checkOut: addDays(nextFriday, 2) };
      }
    },
    {
      label: '+7 nights',
      getValue: () => ({ checkIn: today, checkOut: addDays(today, 7) })
    }
  ];

  const isDateBlocked = (date: Date) => {
    return blockedDates.some(blocked => isSameDay(blocked, date));
  };

  const isDateDisabled = (date: Date) => {
    return isBefore(date, today) || isDateBlocked(date);
  };

  const handleDateClick = (date: Date) => {
    if (isDateDisabled(date)) return;

    if (!checkIn || (checkIn && checkOut)) {
      // Start new selection
      setCheckIn(date);
      setCheckOut(null);
      setFocusedInput('checkout');
    } else {
      // Complete the range
      if (isBefore(date, checkIn)) {
        // Swap if end is before start
        setCheckOut(checkIn);
        setCheckIn(date);
      } else {
        const nights = differenceInDays(date, checkIn);
        if (nights < minNights) {
          // Auto-adjust to meet min nights
          setCheckOut(addDays(checkIn, minNights));
        } else if (maxNights && nights > maxNights) {
          // Don't allow selection beyond max nights
          return;
        } else {
          setCheckOut(date);
        }
      }
    }
  };

  const handleApply = () => {
    if (checkIn && checkOut) {
      onChange?.({ checkIn, checkOut });
      setIsOpen(false);
    }
  };

  const handleClear = () => {
    setCheckIn(null);
    setCheckOut(null);
    setHoverDate(null);
    setFocusedInput('checkin');
  };

  const handleQuickPick = (getValue: () => { checkIn: Date; checkOut: Date }) => {
    const { checkIn: newCheckIn, checkOut: newCheckOut } = getValue();
    setCheckIn(newCheckIn);
    setCheckOut(newCheckOut);
  };

  const renderCalendar = (monthOffset: number = 0) => {
    const displayMonth = addMonths(currentMonth, monthOffset);
    const monthStart = startOfMonth(displayMonth);
    const monthEnd = endOfMonth(displayMonth);
    const calendarStart = startOfWeek(monthStart);
    const calendarEnd = endOfWeek(monthEnd);
    const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return (
      <div className="flex-1 min-w-[280px]" key={monthOffset}>
        {/* Month/year header - consistent for both calendars */}
        <div className="text-center mb-6">
          <div className="text-base font-semibold text-gray-900">
            {MONTHS[displayMonth.getMonth()]} {displayMonth.getFullYear()}
          </div>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 mb-2">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-gray-500 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-0">
          {days.map((day, idx) => {
            const isOutsideMonth = day.getMonth() !== displayMonth.getMonth();
            const isDisabled = isDateDisabled(day);
            const isSelected = (checkIn && isSameDay(day, checkIn)) || (checkOut && isSameDay(day, checkOut));
            const isInRange = checkIn && checkOut && isWithinInterval(day, { start: checkIn, end: checkOut });
            const isHoverRange = checkIn && !checkOut && hoverDate && !isBefore(day, checkIn) && !isAfter(day, hoverDate) && isWithinInterval(day, { start: checkIn, end: hoverDate });
            const isToday = isSameDay(day, today);

            return (
              <button
                key={idx}
                onClick={() => handleDateClick(day)}
                onMouseEnter={() => setHoverDate(day)}
                disabled={isDisabled}
                className={cn(
                  "h-12 w-full text-sm relative transition-colors",
                  isOutsideMonth && "text-gray-300",
                  isDisabled && "text-gray-200 cursor-not-allowed line-through",
                  !isDisabled && !isOutsideMonth && "hover:bg-gray-100",
                  isSelected && "bg-black text-white font-semibold hover:bg-black",
                  isInRange && !isSelected && "bg-gray-100",
                  isHoverRange && !isSelected && "bg-gray-50",
                  isToday && !isSelected && "font-bold underline"
                )}
                aria-label={format(day, 'EEEE, d MMMM yyyy')}
                aria-disabled={isDisabled}
                aria-selected={isSelected}
              >
                {format(day, 'd')}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <div className={cn("flex gap-0", className)}>
        {/* Check-in input */}
        <PopoverTrigger asChild>
          <button
            onClick={() => {
              setIsOpen(true);
              setFocusedInput('checkin');
            }}
            className={cn(
              "flex-1 p-5 md:p-6 hover:bg-gray-50/50 transition-colors text-left",
              focusedInput === 'checkin' && isOpen && "bg-gray-50"
            )}
          >
            <div className="flex items-center gap-3">
              <CalendarIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <label className="block text-xs font-medium text-muted-foreground mb-1">Check-in</label>
                <div className="text-sm font-normal text-gray-500">
                  {checkIn ? format(checkIn, 'MMM d, yyyy') : 'Add date'}
                </div>
              </div>
            </div>
          </button>
        </PopoverTrigger>

        {/* Check-out input */}
        <PopoverTrigger asChild>
          <button
            onClick={() => {
              setIsOpen(true);
              setFocusedInput('checkout');
            }}
            className={cn(
              "flex-1 p-5 md:p-6 hover:bg-gray-50/50 transition-colors text-left border-l border-gray-200",
              focusedInput === 'checkout' && isOpen && "bg-gray-50"
            )}
          >
            <div className="flex items-center gap-3">
              <CalendarIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <label className="block text-xs font-medium text-muted-foreground mb-1">Check-out</label>
                <div className="text-sm font-normal text-gray-500">
                  {checkOut ? format(checkOut, 'MMM d, yyyy') : 'Add date'}
                </div>
              </div>
            </div>
          </button>
        </PopoverTrigger>
      </div>

      <PopoverContent
        className="w-auto p-0 bg-white rounded-2xl border-0 shadow-xl"
        align="start"
        ref={popoverRef}
      >
        <div className="p-6">
          {/* Validation hint */}
          {checkIn && !checkOut && (
            <div className="mb-4 text-sm text-gray-600">
              {minNights > 0 ? `Select a check-out date (minimum ${minNights} night${minNights > 1 ? 's' : ''})` : 'Select a check-out date'}
            </div>
          )}

          {/* Calendar(s) with navigation */}
          <div className="flex items-center gap-4">
            {/* Left navigation arrow */}
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-3 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
              aria-label="Previous month"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Calendars container */}
            <div className="flex gap-8 flex-1">
              {renderCalendar(0)}
              {!isMobile && renderCalendar(1)}
            </div>

            {/* Right navigation arrow */}
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-3 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
              aria-label="Next month"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={handleClear}
              className="rounded-lg"
            >
              Clear dates
            </Button>
            <Button
              onClick={handleApply}
              disabled={!checkIn || !checkOut}
              className="bg-black hover:bg-gray-800 text-white rounded-lg"
            >
              Apply
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
