import { useEffect, useRef, useState } from "react";
import { Clock } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const TIMES = Array.from({ length: 96 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`);

const TimeSelect = ({ value, onChange, label, className }: { value: string; onChange: (v: string) => void; label: string; className?: string }) => {
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-time="${value || "09:00"}"]`);
      el?.scrollIntoView({ block: "center" });
    });
  }, [open, value]);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button type="button" aria-label={label} className={cn(className, "flex items-center justify-between text-left")}>
          <span className={value ? "" : "text-muted-foreground"}>{value || "Select a time"}</span>
          <Clock className="h-4 w-4 text-gold" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-40 p-1">
        <div ref={listRef} role="listbox" aria-label={label} className="max-h-64 overflow-y-auto">
          {TIMES.map((t) => (
            <button key={t} type="button" role="option" aria-selected={t === value} data-time={t}
              onClick={() => { onChange(t); setOpen(false); }}
              className={cn("w-full px-3 py-2 text-sm text-left tabular-nums hover:bg-gold/10", t === value && "bg-gold/20 text-gold")}>
              {t}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default TimeSelect;
