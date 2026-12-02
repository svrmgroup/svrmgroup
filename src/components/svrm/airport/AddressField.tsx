import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { MapPin } from "lucide-react";

type Suggestion = { placeId: string; text: string; sig?: string };

/** Free-text address with Google suggestions as the guest types; typing a full address by hand always works. */
const AddressField = ({ value, onChange, placeholder, className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) => {
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const token = useRef<string>(crypto.randomUUID());
  const typed = useRef(false);
  const seq = useRef(0);

  useEffect(() => {
    if (!typed.current || value.trim().length < 3) { setItems([]); return; }
    const id = ++seq.current;
    const t = setTimeout(async () => {
      const { data } = await supabase.functions.invoke("places-suggest", { body: { input: value, sessionToken: token.current } });
      if (id !== seq.current) return;
      setItems(data?.suggestions ?? []);
      setActive(-1);
      setOpen(true);
    }, 300);
    return () => clearTimeout(t);
  }, [value]);

  const pick = async (s: Suggestion) => {
    typed.current = false;
    setOpen(false);
    setItems([]);
    onChange(s.text);
    const { data } = await supabase.functions.invoke("places-suggest", { body: { action: "details", placeId: s.placeId, sig: s.sig, sessionToken: token.current } });
    token.current = crypto.randomUUID();
    if (data?.label) onChange(data.label);
  };

  return (
    <div className="relative">
      <input
        type="text" role="combobox" aria-expanded={open && items.length > 0} aria-autocomplete="list" autoComplete="street-address"
        value={value} placeholder={placeholder} className={className} maxLength={200}
        onChange={(e) => { typed.current = true; onChange(e.target.value); }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (!open || !items.length) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
          else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(items[active]); }
          else if (e.key === "Escape") setOpen(false);
        }}
      />
      {open && items.length > 0 && (
        <ul role="listbox" className="absolute z-30 left-0 right-0 mt-1 bg-background border border-border/60 shadow-xl max-h-72 overflow-auto">
          {items.map((s, i) => (
            <li key={s.placeId} role="option" aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); pick(s); }}
              className={`flex items-start gap-2 px-4 py-3 text-sm cursor-pointer ${i === active ? "bg-gold/10" : "hover:bg-gold/10"}`}>
              <MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /> {s.text}
            </li>
          ))}
          <li className="px-4 py-2 text-[11px] text-muted-foreground text-right">Powered by Google</li>
        </ul>
      )}
    </div>
  );
};
export default AddressField;
