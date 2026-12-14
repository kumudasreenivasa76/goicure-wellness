import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Printer } from "lucide-react";
import logo from "@/assets/goiretreat-logo.png";
import heroImage from "@/assets/partner-hero-new.jpg";
import dashboardImage from "@/assets/partner-dashboard-real.jpg";

// The partner brochure: a print-ready summary of everything hosts get.
// "Save as PDF" uses the browser's own print dialog, so no file needs to be hosted.

const PAGE = "brochure-page mx-auto mb-8 w-full max-w-[820px] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_20px_50px_-30px_rgba(16,24,40,0.4)]";
const EYEBROW = "text-[12px] font-semibold uppercase tracking-[0.16em] text-[#2F7A5C]";
const H2 = "mt-2 font-outfit text-[26px] font-semibold leading-tight text-[#0F2F25]";

const FEATURES = [
  { title: "Your listing", items: ["A full page for each retreat with photos, dates, rooms and schedule", "A map and area guide for your location", "Reviews from guests who have stayed"] },
  { title: "Bookings and payments", items: ["Bookings, calendar and guest details in one dashboard", "Deposits and payments handled for you", "Room management, room assignment and availability"] },
  { title: "Packages and add-ons", items: ["Basic, Premium and Luxury packages that you define", "Sell extras: welcome kits, wellness products, food, experiences, travel and merchandise", "Guests can buy your merchandise when they book or during their stay"] },
  { title: "QR guest check-in", items: ["Every booking has its own QR code", "Scan to check a guest in and out", "Track sessions, meals, activities and spa visits"] },
  { title: "Marketing tools", items: ["Message past and future guests by email, WhatsApp or text", "Make a brochure with your own photos, or upload yours", "Automatic messages, and stays synced to your calendar"] },
  { title: "Your branding", items: ["Your own mini site with a choice of themes", "We design, make and deliver sustainable merchandise with your logo, in biodegradable packaging", "Messages sent in your retreat's name"] },
  { title: "Host rewards", items: ["Earn points for bookings, reviews and referrals", "Four host levels with growing benefits", "Fund your own offers for returning guests"] },
  { title: "Team and support", items: ["Add team members with their own roles", "Add-on services: SEO, success manager, marketing team, redesign", "A help centre and a partnership team to talk to"] },
];

const PLANS = [
  { name: "Starter", rate: "15%", note: "For new retreat centres" },
  { name: "Professional", rate: "12%", note: "For growing retreats" },
  { name: "Enterprise", rate: "10%", note: "For large operations" },
];

const STEPS = [
  "Fill in the short application about your retreat.",
  "Our team reviews it and gets back to you.",
  "Add your photos, dates, rooms and packages.",
  "Go live and start taking bookings.",
];

const PartnerBrochure = () => {
  // Opened from "Download as PDF": go straight to the print window once the photos have loaded.
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("print")) return;
    const timer = window.setTimeout(() => window.print(), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
  <div className="min-h-screen bg-[#EEF2EE] px-4 py-8 font-jakarta text-neutral-800 print:bg-white print:p-0">
    <style>{`
      @media print {
        @page { size: A4; margin: 10mm; }
        .no-print { display: none !important; }
        .brochure-page { box-shadow: none !important; border: 0 !important; border-radius: 0 !important; margin: 0 auto !important; break-after: page; }
        .brochure-page:last-child { break-after: auto; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      }
    `}</style>

    <div className="no-print mx-auto mb-6 flex w-full max-w-[820px] flex-wrap items-center justify-between gap-3">
      <Link to="/list-your-retreat" className="inline-flex items-center gap-2 text-[15px] font-medium text-[#174D3A] hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back
      </Link>
      <div className="flex items-center gap-3">
        <p className="text-sm text-neutral-600">In the print window, choose "Save as PDF".</p>
        <Button onClick={() => window.print()} className="h-11 rounded-full bg-[#174D3A] px-6 text-[15px] font-medium text-white hover:bg-[#123E2F]">
          <Printer className="mr-2 h-4 w-4" /> Print or save as PDF
        </Button>
      </div>
    </div>

    {/* Page 1: cover */}
    <section className={PAGE}>
      <div className="relative h-[420px]">
        <img src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F18] via-[#0B1F18]/45 to-transparent" />
        <img src={logo} alt="GoiRetreat" className="absolute left-8 top-8 h-10 rounded-lg bg-white/90 p-1.5" />
        <div className="absolute inset-x-0 bottom-0 p-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#9CC7B0]">Partner brochure</p>
          <h1 className="mt-2 font-outfit text-[42px] font-semibold leading-[1.05] text-white">List Your Retreat With Us</h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85">Everything a retreat host gets with GoiRetreat, in one short read.</p>
        </div>
      </div>
      <div className="grid gap-6 p-8 sm:grid-cols-3">
        {[["Free to list", "No setup fee and no subscription."], ["Pay on bookings only", "A commission on confirmed bookings."], ["One dashboard", "Bookings, guests, check-in and marketing together."]].map(([title, text]) => (
          <div key={title}>
            <p className="font-outfit text-[17px] font-semibold text-[#0F2F25]">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-neutral-600">{text}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Page 2: features */}
    <section className={`${PAGE} p-8`}>
      <p className={EYEBROW}>What you get</p>
      <h2 className={H2}>Features for retreat hosts</h2>
      <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {FEATURES.map((group) => (
          <div key={group.title} className="break-inside-avoid">
            <h3 className="border-b border-neutral-200 pb-2 font-outfit text-[17px] font-semibold text-[#174D3A]">{group.title}</h3>
            <ul className="mt-3 space-y-2">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    {/* Page 3: dashboard, pricing, steps */}
    <section className={`${PAGE} p-8`}>
      <p className={EYEBROW}>The dashboard</p>
      <h2 className={H2}>Manage everything from one place</h2>
      <img src={dashboardImage} alt="The partner dashboard" className="mt-5 h-56 w-full rounded-xl object-cover" />

      <p className={`${EYEBROW} mt-9`}>Pricing</p>
      <h2 className={H2}>Simple, transparent pricing</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {PLANS.map((plan) => (
          <div key={plan.name} className="rounded-xl border border-neutral-200 p-5">
            <p className="font-outfit text-[17px] font-semibold text-[#0F2F25]">{plan.name}</p>
            <p className="mt-2 font-outfit text-[34px] font-semibold leading-none text-[#174D3A]">{plan.rate}</p>
            <p className="mt-1 text-[13px] text-neutral-500">per booking</p>
            <p className="mt-2 text-sm text-neutral-600">{plan.note}</p>
          </div>
        ))}
      </div>

      <p className={`${EYEBROW} mt-9`}>Getting started</p>
      <h2 className={H2}>Four steps to your first booking</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {STEPS.map((step, i) => (
          <li key={step} className="flex items-start gap-3 rounded-xl bg-[#F4F8F5] p-4 text-sm leading-relaxed text-neutral-700">
            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#174D3A] text-[13px] font-semibold text-white">{i + 1}</span>
            <span className="pt-0.5 text-sm">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-9 rounded-xl bg-[#0F2F25] p-6 text-center">
        <p className="font-outfit text-[22px] font-semibold text-white">Ready to get started?</p>
        <p className="mt-1 text-sm text-white/80">Start your free listing at goiretreat.com/list-your-retreat or write to hello@goiretreat.com</p>
      </div>
    </section>
  </div>
  );
};

export default PartnerBrochure;
