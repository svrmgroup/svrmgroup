import SmartImage from "@/components/svrm/SmartImage";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useListingPhotoRows } from "@/hooks/useListingPhotos";
import { photoSlotKey, type TransferVehicle } from "@/lib/airportTransfer";
import { ArrowDown, ArrowUp, Steering } from "./icons";
import { cn } from "@/lib/utils";

/** First admin photo in one slot, or nothing — empty slots never show on the public page. */
function SlotPhoto({ vehicle, slot, label, captionFallback }: { vehicle: string; slot: string; label: string; captionFallback?: string }) {
  const { data } = useListingPhotoRows("service", photoSlotKey(vehicle, slot));
  const photo = data?.[0];
  if (!photo) return null;
  const caption = photo.caption || captionFallback;
  return (
    <figure className="space-y-2">
      <img src={photo.url} alt={photo.alt_text || label} className="w-full aspect-[4/3] object-cover border border-border/40" loading="lazy" />
      {caption && <figcaption className="text-xs text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** Card image: the admin exterior photo when one is added, otherwise the fleet photo. */
export function VehicleImage({ slug, fallback, alt }: { slug: string; fallback?: string; alt: string }) {
  const { data } = useListingPhotoRows("service", photoSlotKey(slug, "exterior"));
  const src = data?.[0]?.url ?? fallback;
  return src ? <SmartImage src={src} alt={data?.[0]?.alt_text || alt} wrapperClassName="w-full h-full" className="w-full h-full object-contain" loading="eager" /> : null;
}

function SlotsOrNote({ vehicle, slots }: { vehicle: string; slots: { slot: string; label: string }[] }) {
  // Each slot renders itself only when it has a photo.
  const rows = slots.map((s) => useListingPhotoRows("service", photoSlotKey(vehicle, s.slot)));
  const any = rows.some((r) => (r.data?.length ?? 0) > 0);
  const loading = rows.some((r) => r.isLoading);
  return (
    <>
      <div className="grid sm:grid-cols-2 gap-4">
        {slots.map((s) => <SlotPhoto key={s.slot} vehicle={vehicle} slot={s.slot} label={s.label} />)}
      </div>
      {!any && !loading && (
        <p className="text-sm text-muted-foreground border border-border/40 p-4">
          Ask SVRM to confirm luggage space — we'll send you photos of this vehicle on WhatsApp.
        </p>
      )}
    </>
  );
}

const CabinPanel = ({ vehicle, open, onOpenChange, onChoose }: {
  vehicle: TransferVehicle | null; open: boolean; onOpenChange: (o: boolean) => void; onChoose: () => void;
}) => {
  const [row, setRow] = useState<string | null>(null);
  if (!vehicle) return null;
  const plan = vehicle.seatPlan;
  const selected = plan?.find((r) => r.slot === row);
  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) setRow(null); }}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-surface-raised border-border/60">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{vehicle.model}</DialogTitle>
          <DialogDescription>
            You book the whole vehicle with your own chauffeur — seats are not booked individually.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="seats" className="mt-2">
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="seats">Seat layout</TabsTrigger>
            <TabsTrigger value="luggage">Luggage space</TabsTrigger>
          </TabsList>
          <TabsContent value="seats" className="space-y-4 pt-4">
            {plan ? (
              <>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Front of vehicle</p>
                <div className="mx-auto w-full max-w-[260px] border-2 border-gold/50 rounded-[48px_48px_20px_20px] p-4 space-y-3" aria-label="Top-down seat layout">
                  {plan.map((r) => (
                    <button
                      key={r.slot}
                      type="button"
                      onClick={() => setRow(r.slot === row ? null : r.slot)}
                      aria-pressed={r.slot === row}
                      aria-label={`${r.label}, ${r.facing === "forward" ? "facing forward" : "facing backward"}`}
                      className={cn("w-full border px-2 py-2 transition", r.slot === row ? "border-gold bg-gold/10" : "border-border/50 hover:border-gold/60")}
                    >
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1.5">
                        <span>{r.label}</span>
                        <span className="flex items-center gap-1">{r.facing === "forward" ? <ArrowUp /> : <ArrowDown />}{r.facing === "forward" ? "Forward" : "Backward"}</span>
                      </div>
                      <div className="flex justify-between gap-1.5">
                        {r.seats.map((s, i) => (
                          <span key={i} className={cn("flex-1 h-9 rounded-md flex items-center justify-center text-[10px]",
                            s === "chauffeur" ? "bg-primary text-primary-foreground" : "bg-foreground/15 text-foreground/70")}>
                            {s === "chauffeur" ? <span className="flex items-center gap-1"><Steering />Chauffeur</span> : ""}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-center text-muted-foreground">Tap a row to see its photo. The chauffeur drives on the right-hand side.</p>
                {selected && <SlotPhoto vehicle={vehicle.slug} slot={selected.slot} label={`${vehicle.model} — ${selected.label}`} />}
                {vehicle.hasSlidingDoor && <SlotPhoto vehicle={vehicle.slug} slot="sliding-door" label={`${vehicle.model} with the sliding door open`} />}
              </>
            ) : (
              <p className="text-sm text-muted-foreground border border-border/40 p-4">
                Ask SVRM to confirm the seat layout of this vehicle — we'll send it with your quote.
              </p>
            )}
          </TabsContent>
          <TabsContent value="luggage" className="space-y-4 pt-4">
            <p className="text-sm text-muted-foreground">Photographed with the rear seats in their normal travelling position.</p>
            <SlotsOrNote vehicle={vehicle.slug} slots={[{ slot: "boot-empty", label: `${vehicle.model} boot, empty` }, { slot: "boot-loaded", label: `${vehicle.model} boot, loaded` }]} />
          </TabsContent>
        </Tabs>
        <button type="button" onClick={onChoose} className="mt-2 w-full bg-primary text-primary-foreground uppercase tracking-[0.22em] text-xs px-6 py-4">
          Choose this vehicle
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default CabinPanel;
