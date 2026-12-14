import { useEffect, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, Loader2, Mail, MapPin, MessageCircle } from "lucide-react";
import { MiniSiteAssistant } from "@/components/minisite/MiniSiteAssistant";
import { accentOf, buttonShapeClass, templateBackground, loadPublicMiniSite, safeUrl, whatsappUrl, type MiniSite as MiniSiteData } from "@/lib/miniSite";
import backgroundImage from "@/assets/partner-hero-retreat.jpg";
import logo from "@/assets/goiretreat-logo.png";

/** Opens in-site addresses with the router and everything else in a new tab. */
const SmartLink = ({ to, className, children }: { to: string; className: string; children: React.ReactNode }) =>
  to.startsWith("/") ? (
    <Link to={to} className={className}>{children}</Link>
  ) : (
    <a href={to} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  );

const MiniSite = () => {
  const { slug = "" } = useParams();
  const [site, setSite] = useState<MiniSiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [openPolicy, setOpenPolicy] = useState<string | null>(null);

  useEffect(() => {
    document.body.dataset.hideChat = "1";
    return () => {
      delete document.body.dataset.hideChat;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadPublicMiniSite(slug).then((result) => {
      if (!active) return;
      setSite(result);
      setLoading(false);
      if (result?.name) document.title = `${result.name} | GoiRetreat`;
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const template = site?.template ?? "photo";
  const shape = buttonShapeClass(site?.buttonShape);
  const accent = accentOf(site);

  const shell = (children: React.ReactNode) => (
    <div
      className="relative min-h-screen flex items-start justify-center px-4 py-8 sm:py-12 font-jakarta"
      style={{
        "--ms": accent,
        background: templateBackground(template, accent),
      } as CSSProperties}
    >
      {template === "photo" && (
        <>
          <img src={backgroundImage} alt="" className="fixed inset-0 h-full w-full object-cover" />
          <div className="fixed inset-0 bg-white/10" />
        </>
      )}
      <main
        className={
          template === "clean" || template === "banner"
            ? "relative z-10 w-full max-w-[480px] overflow-hidden rounded-[24px] border border-neutral-200 bg-white px-6 py-9 sm:px-9"
            : template === "paper"
            ? "relative z-10 w-full max-w-[480px] rounded-[6px] border border-[#E2D9C6] bg-[#FFFDF8] px-6 py-9 shadow-sm sm:px-9"
            : "relative z-10 w-full max-w-[480px] rounded-[32px] bg-white/95 backdrop-blur-md shadow-2xl px-6 py-9 sm:px-9"
        }
      >
        {children}
      </main>
    </div>
  );

  if (loading) {
    return shell(
      <div className="flex justify-center py-16">
        <Loader2 className="h-7 w-7 animate-spin text-[#174D3A]" />
      </div>
    );
  }

  if (!site) {
    return shell(
      <div className="text-center py-8">
        <h1 className="font-outfit text-[26px] font-semibold tracking-[-0.02em] text-[#0F2F25]">Page not found</h1>
        <p className="mt-3 text-[15px] text-neutral-600">This link doesn't lead to a retreat page. Check the address and try again.</p>
        <Link
          to="/"
          className="mt-7 inline-flex h-12 items-center justify-center rounded-xl bg-[#174D3A] px-7 text-base font-semibold text-white hover:bg-[#123E2F]"
        >
          Go to GoiRetreat
        </Link>
      </div>
    );
  }

  const bookingUrl = safeUrl(site.bookingUrl);
  const photoUrl = safeUrl(site.photoUrl);
  const links = site.links
    .map((link) => ({ ...link, href: safeUrl(link.url) }))
    .filter((link) => link.label.trim() && link.href);
  const policies = site.policies.filter((p) => p.title.trim() && p.text.trim());
  const whatsapp = whatsappUrl(site.whatsapp);
  const initials = site.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  return shell(
    <>
      {template === "banner" && (
        <img src={backgroundImage} alt="" className="-mx-6 -mt-9 mb-7 h-36 w-[calc(100%+3rem)] max-w-none object-cover sm:-mx-9 sm:w-[calc(100%+4.5rem)]" />
      )}

      {!site.published && (
        <p className="mb-6 rounded-xl bg-amber-50 px-4 py-2.5 text-center text-xs font-semibold text-amber-800">
          Preview. This page is not published yet.
        </p>
      )}

      {/* Who this is */}
      <header className="text-center">
        {photoUrl ? (
          <img src={photoUrl} alt="" className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-white shadow-md" />
        ) : (
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[var(--ms)] font-outfit text-3xl font-semibold text-white ring-4 ring-white shadow-md">
            {initials || "G"}
          </div>
        )}
        <h1 className={`mt-5 text-[30px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#0F2F25] ${template === "paper" ? "font-serif" : "font-outfit"}`}>
          {site.name}
        </h1>
        {site.location && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500">
            <MapPin className="h-4 w-4" />
            {site.location}
          </p>
        )}
        {site.tagline && <p className="mx-auto mt-4 max-w-[360px] text-[15px] leading-relaxed text-neutral-700">{site.tagline}</p>}
      </header>

      {/* Booking */}
      {bookingUrl && (
        <SmartLink
          to={bookingUrl}
          className={`mt-7 flex h-14 w-full items-center justify-center gap-2 ${shape} bg-[var(--ms)] text-[17px] font-semibold text-white hover:brightness-90 transition`}
        >
          {site.bookingLabel || "Book your stay"}
          <ArrowRight className="h-5 w-5" />
        </SmartLink>
      )}

      {/* Links */}
      {links.length > 0 && (
        <nav className="mt-3 space-y-3" aria-label="Links">
          {links.map((link) => (
            <SmartLink
              key={link.id}
              to={link.href!}
              className={`flex h-[52px] w-full items-center justify-between ${shape} border border-[var(--ms)] bg-white px-5 text-[15px] font-semibold text-[var(--ms)] hover:bg-neutral-50 transition-colors`}
            >
              <span className="truncate">{link.label}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </SmartLink>
          ))}
        </nav>
      )}

      {/* About */}
      {site.about && (
        <section className="mt-8">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ms)]">About</h2>
          <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-neutral-700">{site.about}</p>
        </section>
      )}

      {/* Assistant */}
      {site.assistantEnabled !== false && (
        <div className="mt-8">
          <MiniSiteAssistant site={site} />
        </div>
      )}

      {/* Policies */}
      {policies.length > 0 && (
        <section className="mt-8">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ms)]">Policies</h2>
          <div className="mt-2 divide-y divide-neutral-200 border-y border-neutral-200">
            {policies.map((policy) => {
              const open = openPolicy === policy.id;
              return (
                <div key={policy.id}>
                  <button
                    type="button"
                    onClick={() => setOpenPolicy(open ? null : policy.id)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-[15px] font-semibold text-neutral-900"
                  >
                    {policy.title}
                    <ChevronDown className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && <p className="whitespace-pre-line pb-4 text-sm leading-relaxed text-neutral-600">{policy.text}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Contact */}
      {(site.contactEmail || whatsapp) && (
        <section className={`mt-8 grid gap-3 ${site.contactEmail && whatsapp ? "sm:grid-cols-2" : ""}`}>
          {site.contactEmail && (
            <a
              href={`mailto:${site.contactEmail}`}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              <Mail className="h-4 w-4" />
              Email us
            </a>
          )}
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          )}
        </section>
      )}

      <footer className="mt-9 flex items-center justify-center gap-2 text-xs text-neutral-500">
        <span>Listed on</span>
        <Link to="/" aria-label="GoiRetreat home">
          <img src={logo} alt="GoiRetreat" className="h-5" />
        </Link>
      </footer>
    </>
  );
};

export default MiniSite;
