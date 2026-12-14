import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Check, HeartHandshake } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useStoredValue, newId } from "@/lib/guestPass";
import { GIVE_CAUSES } from "@/data/giveCauses";

const WRAP = "mx-auto w-full max-w-[1180px] px-5 md:px-8";
const EYEBROW = "text-[13px] font-semibold uppercase tracking-[0.14em] text-[#2F7A5C]";
const H2 = "font-outfit text-[28px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[36px]";
const SOFT_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]";
const GREEN_BUTTON = "rounded-full bg-[#174D3A] text-white hover:bg-[#123E2F]";

const AMOUNTS = [10, 25, 50, 100];

interface Pledge { id: string; cause: string; amount: number; monthly: boolean; name: string; at: string }

const STEPS = [
  { title: "Choose a cause", text: "Pick the work you care about most, or split your gift across all three." },
  { title: "Choose an amount", text: "Give once or every month. Any amount is welcome." },
  { title: "See where it goes", text: "We will share updates on what your contribution helped with." },
];

/** GoiCure Give: the giving side of GoiRetreat, where travelers and hosts can contribute to causes. */
const Give = () => {
  const [cause, setCause] = useState("all");
  const [amount, setAmount] = useState<number>(25);
  const [custom, setCustom] = useState("");
  const [monthly, setMonthly] = useState(false);
  const [name, setName] = useState("");
  const [pledges, setPledges] = useStoredValue<Pledge[]>("goicure-give-pledges", () => []);

  const chosen = custom ? Number(custom) : amount;
  const causeName = cause === "all" ? "All three causes" : GIVE_CAUSES.find((c) => c.id === cause)?.title || "";

  const contribute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chosen || chosen < 1) {
      toast.error("Enter an amount of $1 or more");
      return;
    }
    setPledges((prev) => [{ id: newId(), cause: causeName, amount: Math.round(chosen * 100) / 100, monthly, name: name.trim(), at: new Date().toISOString() }, ...prev]);
    setCustom("");
    toast.success("Thank you. Your pledge is saved.");
  };

  const pick = (id: string) => {
    setCause(id);
    document.getElementById("contribute")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white font-jakarta text-neutral-800">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0F2F25]">
        <img src={GIVE_CAUSES[1].image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2F25] via-[#0F2F25]/85 to-[#0F2F25]/40" />
        <div className={cn(WRAP, "relative py-20 md:py-28")}>
          <div className="max-w-[640px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white backdrop-blur-md">
              <HeartHandshake className="h-4 w-4" />
              GoiCure Give
            </span>
            <h1 className="mt-5 font-outfit text-[40px] font-semibold leading-[1.08] tracking-tight text-white md:text-[58px]">
              Give and contribute
            </h1>
            <p className="mt-5 max-w-[540px] text-[17px] leading-relaxed text-white/80 md:text-lg">
              GoiCure Give is the giving side of GoiRetreat. Rest well, and help someone else on the way: support rescue dogs, meals for people who need them, and safe places to sleep.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="h-12 rounded-full bg-white px-7 text-[15px] font-medium text-[#0F2F25] hover:bg-white/90">
                <a href="#contribute" className="text-[15px]">Contribute now <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button asChild variant="outline" className="h-12 rounded-full border-white/30 bg-white/10 px-7 text-[15px] font-medium text-white backdrop-blur-md hover:bg-white/20 hover:text-white">
                <a href="#causes" className="text-[15px]">See the causes</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Causes */}
      <section id="causes" className="scroll-mt-24 py-16 md:py-24">
        <div className={WRAP}>
          <div className="mx-auto max-w-2xl text-center">
            <p className={EYEBROW}>The causes</p>
            <h2 className={cn(H2, "mt-3")}>Three kinds of work we support</h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">Choose one to give to, or give to all three.</p>
          </div>
          <div className="mt-12 space-y-8">
            {GIVE_CAUSES.map((c, i) => (
              <article key={c.id} className={cn("grid overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white md:grid-cols-2", SOFT_SHADOW)}>
                <img src={c.image} alt={c.alt} loading="lazy" className={cn("h-64 w-full object-cover md:h-full md:min-h-[340px]", i % 2 === 1 && "md:order-2")} />
                <div className="flex flex-col justify-center p-6 md:p-10">
                  <p className={EYEBROW}>{c.tag}</p>
                  <h3 className="mt-2 font-outfit text-2xl font-semibold text-[#0F2F25] md:text-[28px]">{c.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-600">{c.long}</p>
                  <ul className="mt-4 space-y-2">
                    {c.helps.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-neutral-700">
                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#174D3A]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Button className={cn(GREEN_BUTTON, "mt-6 h-11 self-start px-6 text-[15px] font-medium")} onClick={() => pick(c.id)}>
                    Give to this cause
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#F6F8F5] py-16 md:py-20">
        <div className={WRAP}>
          <h2 className={cn(H2, "text-center")}>How giving works</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className={cn("rounded-2xl border border-neutral-200/80 bg-white p-6", SOFT_SHADOW)}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#174D3A] font-outfit text-base font-semibold text-white">{i + 1}</span>
                <h3 className="mt-4 font-outfit text-lg font-semibold text-[#0F2F25]">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contribute */}
      <section id="contribute" className="scroll-mt-24 py-16 md:py-24">
        <div className={cn(WRAP, "grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14")}>
          <div>
            <p className={EYEBROW}>Contribute</p>
            <h2 className={cn(H2, "mt-3")}>Make a contribution</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Choose where your gift goes and how much you would like to give. You can also add a contribution when you book a retreat.
            </p>
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <p className="text-sm leading-relaxed text-amber-900">
                Preview: online payment is not connected yet, so no money is taken. Your pledge is saved in this browser only.
              </p>
            </div>
            {pledges.length > 0 && (
              <div className="mt-8">
                <h3 className="font-outfit text-lg font-semibold text-[#0F2F25]">Your pledges</h3>
                <ul className="mt-3 divide-y divide-neutral-100 rounded-xl border border-neutral-200/80">
                  {pledges.slice(0, 6).map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 text-[15px] text-neutral-700">
                      <span className="text-[15px]">{p.cause}{p.monthly ? " · monthly" : ""}</span>
                      <span className="text-[15px] font-semibold text-[#0F2F25]">${p.amount}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" className="mt-2 text-[13px] text-neutral-500 hover:underline" onClick={() => setPledges([])}>Clear my pledges</button>
              </div>
            )}
          </div>

          <form onSubmit={contribute} className={cn("rounded-[22px] border border-neutral-200/80 bg-white p-6 md:p-8", SOFT_SHADOW)}>
            <fieldset>
              <legend className="text-[15px] font-semibold text-[#0F2F25]">Where should it go?</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {[{ id: "all", title: "All three causes" }, ...GIVE_CAUSES].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={cause === c.id}
                    onClick={() => setCause(c.id)}
                    className={cn("rounded-xl border px-4 py-3 text-left text-[15px] font-medium transition-colors", cause === c.id ? "border-[#174D3A] bg-[#EAF2EA] text-[#174D3A]" : "border-neutral-200 text-neutral-700 hover:border-neutral-300")}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6">
              <legend className="text-[15px] font-semibold text-[#0F2F25]">How much?</legend>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={!custom && amount === a}
                    onClick={() => { setAmount(a); setCustom(""); }}
                    className={cn("h-12 rounded-xl border text-base font-semibold transition-colors", !custom && amount === a ? "border-[#174D3A] bg-[#174D3A] text-white" : "border-neutral-200 text-[#0F2F25] hover:border-neutral-300")}
                  >
                    ${a}
                  </button>
                ))}
              </div>
              <label htmlFor="give-custom" className="mt-3 block text-[13px] font-medium text-neutral-800">Or another amount (USD)</label>
              <Input id="give-custom" type="number" min={1} step="0.01" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="40" className="mt-1.5 h-11 rounded-lg text-[15px]" />
            </fieldset>

            <div className="mt-6 inline-flex rounded-full border border-neutral-200 bg-white p-1">
              {[[false, "Give once"], [true, "Give monthly"]].map(([value, label]) => (
                <button key={String(label)} type="button" aria-pressed={monthly === value} onClick={() => setMonthly(value as boolean)}
                  className={cn("rounded-full px-5 py-2 text-sm font-medium transition-colors", monthly === value ? "bg-[#174D3A] text-white" : "text-neutral-600 hover:text-neutral-900")}>
                  {label}
                </button>
              ))}
            </div>

            <label htmlFor="give-name" className="mt-6 block text-[13px] font-medium text-neutral-800">Your name (optional)</label>
            <Input id="give-name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} className="mt-1.5 h-11 rounded-lg text-[15px]" />

            <Button type="submit" className={cn(GREEN_BUTTON, "mt-6 h-12 w-full text-base font-medium")}>
              Contribute {chosen > 0 ? `$${chosen}` : ""}{monthly ? " a month" : ""}
            </Button>
            <p className="mt-3 text-center text-[13px] text-neutral-500">To: {causeName}</p>
          </form>
        </div>
      </section>

      {/* Closing band */}
      <section className="bg-white px-5 pb-16">
        <div className="mx-auto max-w-[1180px] rounded-[28px] bg-[#0F2F25] px-6 py-12 text-center md:py-14">
          <h2 className="font-outfit text-[26px] font-semibold leading-tight text-white md:text-[32px]">Planning a retreat too?</h2>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/75">Find a place to rest, and add a contribution when you book.</p>
          <Button asChild className="mt-6 h-12 rounded-full bg-white px-7 text-[15px] font-medium text-[#0F2F25] hover:bg-white/90">
            <Link to="/search" className="text-[15px]">Browse retreats</Link>
          </Button>
        </div>
        <p className="mx-auto mt-6 max-w-[1180px] text-center text-xs leading-relaxed text-neutral-500">
          Photos: FEMA and U.S. Navy, public domain, via Wikimedia Commons. They show the kind of work described, not our own projects.
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Give;
