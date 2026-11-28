# Airport transfers: clickable steps, simpler vehicle cards, time menu

## What changes
1. **Clickable steps (Journey · Vehicle · Review)** — each step at the top becomes a button. Guests can always go back to an earlier step (e.g. from Review to Journey or Vehicle). Moving forward is only allowed once the earlier step is complete (journey details filled in; a vehicle chosen before Review), otherwise the same "please add…" prompt shows. The current step is highlighted.
2. **Vehicle cards** — remove the "See seats & luggage" button and its pop-up panel. Each card keeps only "Choose this vehicle".
3. **Time menu** — replace the typed time box (pickup/landing time and the return time) with a button that opens a pop-up list of times in 15-minute steps (00:00 to 23:45), scrollable, with the chosen time highlighted. Picking a time closes the pop-up.

## Technical details
- `src/pages/AirportTransfers.tsx`: wrap each step `<li>` content in a `<button>` calling `goTo(k)` with guards (`journeyReady`, chosen vehicle); `aria-current="step"`.
- Remove the "See seats & luggage" button, the `cabin` URL param, `setCabin`, and `CabinPanel` usage (leave the component file unused or delete it). Admin cabin/boot gallery slots stay untouched.
- New `src/components/svrm/airport/TimeSelect.tsx` using the shared Popover; options generated every 15 min; value stays an `HH:MM` string so the trip store, review summary and WhatsApp message are unchanged.
- Verify in the browser: step navigation back/forward, time pop-up selection, vehicle card buttons, on desktop and mobile.
