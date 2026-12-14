import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-6 pointer-events-auto", className)}
      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
      components={{
        Chevron: ({ orientation }) => 
          orientation === 'left' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
      }}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-8 sm:space-y-0",
        month: "space-y-6",
        caption: "flex justify-center items-center relative mb-6",
        caption_label: "text-base font-semibold text-gray-900",
        nav: "flex items-center absolute inset-x-0 justify-between",
        nav_button: cn(
          "h-8 w-8 bg-transparent p-0 hover:bg-gray-100 rounded-full transition-colors"
        ),
        nav_button_previous: "",
        nav_button_next: "",
        table: "w-full border-collapse",
        head_row: "flex w-full mb-2",
        head_cell:
          "text-gray-500 w-12 h-12 font-medium text-xs flex items-center justify-center",
        row: "flex w-full",
        cell: "w-12 h-12 text-center text-sm p-0 relative flex items-center justify-center",
        day: cn(
          "h-12 w-12 p-0 font-normal rounded-full transition-all hover:bg-gray-100"
        ),
        day_range_end: "day-range-end",
        day_selected:
          "bg-black text-white hover:bg-black hover:text-white focus:bg-black focus:text-white font-semibold",
        day_today: "font-semibold text-black underline decoration-2",
        day_outside:
          "day-outside text-gray-300 opacity-40",
        day_disabled: "text-gray-200 opacity-30 cursor-not-allowed hover:bg-transparent line-through",
        day_range_middle:
          "aria-selected:bg-gray-100 aria-selected:text-gray-900",
        day_hidden: "invisible",
        ...classNames,
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
