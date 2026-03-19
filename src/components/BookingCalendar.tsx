import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BookingCalendarProps {
  selected: Date | undefined;
  onSelect: (date: Date | undefined) => void;
}

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const BookingCalendar = ({ selected, onSelect }: BookingCalendarProps) => {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthName = new Date(viewYear, viewMonth).toLocaleString("en-US", { month: "long", year: "numeric" });

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
    else setViewMonth(viewMonth - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
    else setViewMonth(viewMonth + 1);
  };

  const isToday = (day: number) => {
    return day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
  };

  const isPast = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return d < t;
  };

  const isSunday = (day: number) => {
    return new Date(viewYear, viewMonth, day).getDay() === 0;
  };

  const isSelected = (day: number) => {
    if (!selected) return false;
    return day === selected.getDate() && viewMonth === selected.getMonth() && viewYear === selected.getFullYear();
  };

  const handleSelect = (day: number) => {
    if (isPast(day) || isSunday(day)) return;
    onSelect(new Date(viewYear, viewMonth, day));
  };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1.5 rounded-[8px] hover:bg-secondary transition-colors">
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <span className="text-sm font-medium text-foreground">{monthName}</span>
        <button onClick={nextMonth} className="p-1.5 rounded-[8px] hover:bg-secondary transition-colors">
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-[11px] font-medium text-muted-foreground uppercase tracking-wider py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => (
          <div key={i} className="aspect-square flex items-center justify-center">
            {day !== null && (
              <button
                onClick={() => handleSelect(day)}
                disabled={isPast(day) || isSunday(day)}
                className={`w-full h-full rounded-[8px] text-[13px] font-medium tabular-nums transition-all duration-150 active:scale-95 ${
                  isSelected(day)
                    ? "bg-primary text-primary-foreground shadow-base"
                    : isPast(day) || isSunday(day)
                    ? "text-muted-foreground/30 cursor-not-allowed"
                    : isToday(day)
                    ? "bg-accent/10 text-accent hover:bg-accent/20"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {day}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingCalendar;
