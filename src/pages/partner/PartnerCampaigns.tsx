import { useEffect, useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { cn } from "@/lib/utils";
import { CampaignsTab } from "@/components/partner/campaigns/CampaignsTab";
import { GuestContacts } from "@/components/partner/campaigns/GuestContacts";
import { GuestMessages } from "@/components/partner/campaigns/GuestMessages";
import { BrochureBuilder } from "@/components/partner/campaigns/BrochureBuilder";
import { MessageAutomation } from "@/components/partner/campaigns/MessageAutomation";
import { AdsTools } from "@/components/partner/campaigns/AdsTools";
import { CalendarSync } from "@/components/partner/campaigns/CalendarSync";
import { CampaignFlow } from "@/components/partner/campaigns/CampaignFlow";

type TabId = "start" | "campaigns" | "messages" | "automation" | "guests" | "calendar" | "ads" | "brochure";
// In the order a host would use them.
const TABS: { id: TabId; label: string }[] = [
  { id: "start", label: "Start here" },
  { id: "guests", label: "1. Guests" },
  { id: "calendar", label: "2. Calendar" },
  { id: "automation", label: "3. Automation" },
  { id: "messages", label: "4. Guest messages" },
  { id: "campaigns", label: "5. Campaigns" },
  { id: "brochure", label: "Brochure" },
  { id: "ads", label: "Ads" },
];

const PartnerCampaigns = () => {
  // A link such as /partner/campaigns?tab=guests opens straight on that tab.
  const [tab, setTab] = useState<TabId>(() => {
    const wanted = new URLSearchParams(window.location.search).get("tab");
    return TABS.some((t) => t.id === wanted) ? (wanted as TabId) : "start";
  });
  const [messageGuest, setMessageGuest] = useState<string | null>(null);
  const [messageTemplate, setMessageTemplate] = useState<string | null>(null);
  const [importNow, setImportNow] = useState(0);

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Campaigns" subtitle="Guests, calendar, automatic messages, campaigns, brochures and ads" />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="flex gap-6 overflow-x-auto border-b border-neutral-200">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "-mb-px whitespace-nowrap border-b-2 pb-3 pt-1 text-sm font-medium transition-colors",
                      tab === t.id ? "border-[#174D3A] text-neutral-900" : "border-transparent text-neutral-500 hover:text-neutral-800",
                    )}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === "messages" && <GuestMessages guestId={messageGuest} templateId={messageTemplate} onGuestChange={(id) => { setMessageGuest(id); setMessageTemplate(null); }} />}
              {tab === "automation" && <MessageAutomation onEdit={(guestId, templateId) => { setMessageGuest(guestId); setMessageTemplate(templateId); setTab("messages"); }} />}
              {tab === "ads" && <AdsTools />}
              {tab === "start" && <CampaignFlow onOpen={(to) => setTab(to)} onImport={() => { setImportNow(Date.now()); setTab("guests"); }} />}
              {tab === "calendar" && <CalendarSync />}
              {tab === "guests" && <GuestContacts importNow={importNow} onMessage={(id) => { setMessageGuest(id); setMessageTemplate(null); setTab("messages"); }} />}
              {tab === "brochure" && <BrochureBuilder />}

              {tab === "campaigns" && <CampaignsTab />}

              <p className="text-xs text-neutral-500">The guests and results shown at first are samples so you can see how the page works. Messages open in your own email, WhatsApp or text app; nothing is sent from here.</p>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerCampaigns;
