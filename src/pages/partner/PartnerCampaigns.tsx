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

type TabId = "campaigns" | "messages" | "automation" | "guests" | "ads" | "brochure";
const TABS: { id: TabId; label: string }[] = [
  { id: "campaigns", label: "Campaigns" },
  { id: "messages", label: "Guest messages" },
  { id: "automation", label: "Automation" },
  { id: "guests", label: "Guests and check-in" },
  { id: "ads", label: "Ads" },
  { id: "brochure", label: "Brochure" },
];

const PartnerCampaigns = () => {
  // A link such as /partner/campaigns?tab=guests opens straight on that tab.
  const [tab, setTab] = useState<TabId>(() => {
    const wanted = new URLSearchParams(window.location.search).get("tab");
    return TABS.some((t) => t.id === wanted) ? (wanted as TabId) : "campaigns";
  });
  const [messageGuest, setMessageGuest] = useState<string | null>(null);
  const [messageTemplate, setMessageTemplate] = useState<string | null>(null);

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Campaigns" subtitle="Campaigns, guest messages, automation, check-in, ads and brochures" />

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
              {tab === "guests" && <GuestContacts onMessage={(id) => { setMessageGuest(id); setMessageTemplate(null); setTab("messages"); }} />}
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
