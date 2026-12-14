import { ArrowRight, Check, Megaphone, PenTool, Search, Shirt, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

// Extra services a host can add on top of a listing. Prices are quoted per retreat, so none are shown here.

const WRAP = "mx-auto w-full max-w-[1180px] px-5 md:px-8";
const EYEBROW = "text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]";
const SOFT_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]";
const LIFT = "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_22px_40px_-18px_rgba(16,24,40,0.3)]";

const SERVICES = [
  {
    icon: Search,
    title: "SEO",
    text: "Help more people find your retreat on Google.",
    points: ["Search terms chosen for your retreat", "Your listing and mini site written to rank", "A simple report on where you appear"],
  },
  {
    icon: UserCheck,
    title: "Success manager",
    text: "One person who knows your retreat and helps it grow.",
    points: ["A named contact you can call or message", "Regular check-ins on bookings and reviews", "Advice on dates, pricing and packages"],
  },
  {
    icon: Megaphone,
    title: "Marketing team",
    text: "Our team runs your marketing for you.",
    points: ["Email, WhatsApp and social campaigns", "Photos, captions and offers made for you", "Ads planned and managed for you"],
  },
  {
    icon: PenTool,
    title: "Redesign",
    text: "A fresh look for how your retreat is shown.",
    points: ["Your listing and mini site redesigned", "New brochure and guest messages", "Logo and colours tidied up if you need it"],
  },
  {
    icon: Shirt,
    title: "Merchandise",
    text: "We design it, get it made and deliver it.",
    points: ["Clothing, mats, bottles, journals and kits", "Sustainable materials", "All packaging is biodegradable"],
  },
];

const AddOnServices = ({ onAsk }: { onAsk: () => void }) => (
  <section className="bg-[#F6F8F5] py-16 md:py-24">
    <div className={WRAP}>
      <div className="max-w-2xl">
        <p className={EYEBROW}>Add-on services</p>
        <h2 className="mt-2 font-outfit text-[30px] font-semibold leading-tight text-[#0F2F25] md:text-[38px]">Extra Help When You Want It</h2>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">Your listing works on its own. Add any of these when you want our team to do more of the work.</p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <div key={service.title} className={cn("flex flex-col rounded-[22px] border border-neutral-200/80 bg-white p-6", SOFT_SHADOW, LIFT)}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EA] text-[0px]"><service.icon className="h-5 w-5 text-[#174D3A]" /></span>
            <h3 className="mt-4 font-outfit text-xl font-semibold text-[#0F2F25]">{service.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{service.text}</p>
            <ul className="mt-4 space-y-2">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" /> {point}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="flex flex-col justify-between rounded-[22px] bg-[#0F2F25] p-6">
          <div>
            <h3 className="font-outfit text-xl font-semibold text-white">Not sure what you need?</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">Tell us about your retreat and we will suggest what is worth adding, with a price for each.</p>
          </div>
          <button type="button" onClick={onAsk} className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0F2F25] hover:bg-white/90">
            Ask for a quote <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default AddOnServices;
