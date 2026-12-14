import { BookOpen, CalendarDays, Check, ChevronRight, Megaphone, MessageCircle, Target, Upload, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { CARD, GREEN_BUTTON, HEADING, stageOf, today, useGuestContacts } from "./shared";
import { CALENDAR_FLAG } from "./CalendarSync";

// The first tab on the Campaigns page: what needs doing today, and the steps in the order
// a host would set things up. Each step opens the tool that does it.

export type FlowTarget = "guests" | "calendar" | "automation" | "messages" | "campaigns" | "ads" | "brochure";

const count = (key: string) => {
  try { const saved = JSON.parse(localStorage.getItem(key) || "null"); return Array.isArray(saved) ? saved.length : 0; } catch { return 0; }
};
const flag = (key: string) => { try { return Boolean(localStorage.getItem(key)); } catch { return false; } };

export function CampaignFlow({ onOpen, onImport }: { onOpen: (tab: FlowTarget) => void; onImport: () => void }) {
  const [guests] = useGuestContacts();
  const arriving = guests.filter((g) => stageOf(g) === "arriving");
  const staying = guests.filter((g) => stageOf(g) === "staying");
  const leaving = guests.filter((g) => stageOf(g) === "leaving");
  const soon = guests.filter((g) => stageOf(g) === "upcoming" && g.arrive > today()).length;
  const noContact = guests.filter((g) => !g.email && !g.phone).length;
  const rules = count("goiretreat-message-rules");
  const campaigns = count("goiretreat-campaigns");
  const calendarUsed = flag(CALENDAR_FLAG);

  const steps = [
    { icon: Users, title: "Add your guests", text: "Import a spreadsheet, bring in bookings from a calendar, or add guests one at a time.", status: `${guests.length} on your list${noContact ? `, ${noContact} with no email or phone` : ""}`, done: guests.length > 0, to: "guests" as FlowTarget, action: "Open guest list", extra: true },
    { icon: CalendarDays, title: "Put stays in your calendar", text: "See arrivals and departures by day and send them to Google, Apple or Outlook.", status: calendarUsed ? "Calendar file or link used" : "Not done yet", done: calendarUsed, to: "calendar" as FlowTarget, action: "Open calendar" },
    { icon: Zap, title: "Set up automatic messages", text: "Choose what guests get before they arrive, on the day and after they leave.", status: rules > 0 ? `${rules} message rules saved` : "Using the standard set", done: rules > 0, to: "automation" as FlowTarget, action: "Open automation" },
    { icon: MessageCircle, title: "Message guests who need it today", text: "Welcome people arriving, check on people staying and thank people leaving.", status: `${arriving.length + leaving.length} to message today`, done: arriving.length + leaving.length === 0, to: "messages" as FlowTarget, action: "Write a message" },
    { icon: Megaphone, title: "Send a campaign", text: "Tell past and future guests about new dates or an offer.", status: campaigns > 0 ? `${campaigns} campaigns saved` : "No campaign yet", done: campaigns > 0, to: "campaigns" as FlowTarget, action: "Open campaigns" },
    { icon: BookOpen, title: "Share your brochure", text: "Make a brochure from your photos and send it with your messages.", status: "Optional", done: false, to: "brochure" as FlowTarget, action: "Open brochure" },
    { icon: Target, title: "Reach new guests with ads", text: "Plan an ad and write the words for it.", status: "Optional", done: false, to: "ads" as FlowTarget, action: "Open ads" },
  ];
  const required = steps.slice(0, 5);
  const doneCount = required.filter((s) => s.done).length;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {([["Arriving today", arriving.length], ["Staying now", staying.length], ["Leaving today", leaving.length], ["Coming up", soon]] as const).map(([label, value]) => (
          <div key={label} className={cn(CARD, "p-4")}>
            <p className="text-[13px] text-neutral-500">{label}</p>
            <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{value}</p>
          </div>
        ))}
      </div>

      <section className={CARD}>
        <div className="border-b border-neutral-200 px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className={HEADING}>How to use these tools, in order</h2>
            <p className="text-[13px] text-neutral-500">{doneCount} of {required.length} main steps done</p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-neutral-100"><div className="h-full rounded-full bg-[#174D3A] transition-all" style={{ width: `${(doneCount / required.length) * 100}%` }} /></div>
        </div>
        <ol>
          {steps.map((step, index) => (
            <li key={step.title} className="flex flex-wrap items-center gap-4 border-b border-neutral-100 px-5 py-4 last:border-b-0">
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold", step.done ? "bg-[#174D3A] text-white" : "border border-neutral-300 bg-white text-neutral-700")}>
                {step.done ? <Check className="h-4 w-4" /> : index + 1}
              </span>
              <div className="min-w-0 flex-1 basis-64">
                <p className="flex items-center gap-2 font-medium text-neutral-900"><step.icon className="h-4 w-4 text-[#174D3A]" /> {step.title}</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-neutral-600">{step.text}</p>
                <p className="mt-0.5 text-xs text-neutral-500">{step.status}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {step.extra && (
                  <button type="button" onClick={onImport} className={cn("flex h-9 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium", GREEN_BUTTON)}><Upload className="h-3.5 w-3.5" /> Import guest list</button>
                )}
                <button type="button" onClick={() => onOpen(step.to)} className="flex h-9 items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 text-[13px] font-medium text-neutral-800 hover:bg-neutral-50">{step.action} <ChevronRight className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
