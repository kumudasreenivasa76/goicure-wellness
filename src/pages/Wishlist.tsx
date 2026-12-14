import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, MapPin, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { retreatDetails } from "@/data/retreatDetails";

const KEY = "goiretreat-wishlist";
const SOFT_SHADOW = "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_14px_32px_-18px_rgba(16,24,40,0.22)]";
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

const read = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

/** The retreats a visitor has saved with the heart button. Works without signing in. */
const Wishlist = () => {
  const [ids, setIds] = useState<number[]>(read);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      // Storage blocked: the list still works for this visit.
    }
  }, [ids]);

  const saved = retreatDetails.filter((r) => ids.includes(r.id));
  const ideas = retreatDetails.filter((r) => !ids.includes(r.id)).slice(0, 3);
  const toggle = (id: number) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const card = (r: (typeof retreatDetails)[number]) => {
    const isSaved = ids.includes(r.id);
    return (
      <article key={r.id} className={cn("group relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white", SOFT_SHADOW)}>
        <Link to={`/retreat/${r.id}`} className="block">
          <div className="aspect-[4/3] overflow-hidden">
            <img src={r.images[0]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="p-5">
            <p className="flex items-center gap-1.5 text-[13px] text-neutral-500"><MapPin className="h-3.5 w-3.5" /> {r.place}, {r.country}</p>
            <h3 className="mt-1.5 line-clamp-2 min-h-[44px] text-base font-semibold leading-snug text-[#0F2F25]">{r.title}</h3>
            <div className="mt-4 flex items-end justify-between border-t border-neutral-100 pt-4">
              <p className="flex items-center gap-1 text-sm text-neutral-700"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {r.rating} <span className="text-sm text-neutral-400">· {r.nights} nights</span></p>
              <p className="text-sm text-neutral-500">from <span className="font-outfit text-lg font-semibold text-[#0F2F25]">{money(Math.min(...r.rooms.map((room) => room.price)))}</span></p>
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => toggle(r.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/75 shadow-sm backdrop-blur-md transition-colors hover:bg-white"
        >
          <Heart className={cn("h-4 w-4", isSaved ? "fill-rose-500 text-rose-500" : "text-neutral-700")} />
        </button>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-white font-jakarta text-neutral-800">
      <Header />
      <main className="mx-auto w-full max-w-6xl px-5 py-12 md:py-16">
        <h1 className="font-outfit text-[32px] font-semibold leading-tight tracking-tight text-[#0F2F25] md:text-[40px]">Your wishlist</h1>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-neutral-600">
          Retreats you have saved with the heart button. They are kept on this device.
        </p>

        {saved.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{saved.map(card)}</div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-[#F6F8F5] px-6 py-12 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[0px] shadow-sm"><Heart className="h-5 w-5 text-[#174D3A]" /></span>
            <p className="mt-4 font-outfit text-xl font-semibold text-[#0F2F25]">Nothing saved yet</p>
            <p className="mx-auto mt-1 max-w-sm text-[15px] leading-relaxed text-neutral-600">Tap the heart on any retreat and it will show up here.</p>
            <Button asChild className="mt-5 h-11 rounded-full bg-[#174D3A] px-6 text-[15px] font-medium text-white hover:bg-[#123E2F]">
              <Link to="/search" className="text-[15px]">Browse retreats <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        )}

        {ideas.length > 0 && (
          <>
            <h2 className="mt-14 font-outfit text-2xl font-semibold text-[#0F2F25]">You might also like</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{ideas.map(card)}</div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;
