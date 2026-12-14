import { useEffect, useState, type CSSProperties } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Copy, ExternalLink, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { MiniSiteAssistant } from "@/components/minisite/MiniSiteAssistant";
import templatePhoto from "@/assets/partner-hero-retreat.jpg";
import {
  ASSISTANT_PERSONAS,
  ASSISTANT_TONES,
  MINI_SITE_BUTTON_SHAPES,
  MINI_SITE_COLORS,
  MINI_SITE_TEMPLATES,
  accentOf,
  templateBackground,
  type AssistantTone,
  DEMO_MINI_SITE,
  isValidSlug,
  loadMyMiniSite,
  newId,
  safeUrl,
  saveMiniSite,
  slugify,
  type MiniSite,
} from "@/lib/miniSite";

const FIELD =
  "h-12 rounded-xl border-neutral-300 bg-white text-[15px] placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]";
const AREA =
  "rounded-xl border-neutral-300 bg-white text-[15px] leading-relaxed placeholder:text-neutral-400 focus-visible:ring-1 focus-visible:ring-[#174D3A] focus-visible:ring-offset-0 focus-visible:border-[#174D3A]";
const LABEL = "text-sm font-semibold text-neutral-900";

const Section = ({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) => (
  <section className="rounded-[24px] border border-neutral-200/70 bg-white p-6 sm:p-7">
    <h2 className="font-outfit text-xl font-semibold tracking-[-0.01em] text-[#0F2F25]">{title}</h2>
    <p className="mt-1 mb-5 text-sm text-neutral-500">{hint}</p>
    <div className="space-y-4">{children}</div>
  </section>
);

const ManageMiniSite = () => {
  const { user, isDemo } = useAuth();
  const userId = user && !isDemo ? user.id : null;
  const [site, setSite] = useState<MiniSite | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    loadMyMiniSite(userId).then((loaded) => {
      if (!active) return;
      // Give the demo account something to look at on first visit.
      setSite(isDemo && !loaded.name ? { ...DEMO_MINI_SITE, slug: "my-retreat", published: false } : loaded);
    });
    return () => {
      active = false;
    };
  }, [userId, isDemo]);

  if (!site) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F5F2]">
        <Loader2 className="h-7 w-7 animate-spin text-[#174D3A]" />
      </div>
    );
  }

  const set = <K extends keyof MiniSite>(key: K, value: MiniSite[K]) => setSite({ ...site, [key]: value });
  const pageUrl = `${window.location.origin}/p/${site.slug}`;

  const handleSave = async () => {
    if (!site.name.trim()) return toast.error("Add your retreat name first");
    if (!isValidSlug(site.slug)) return toast.error("The link name needs 3 to 50 letters, numbers or dashes");
    if (site.bookingUrl && !safeUrl(site.bookingUrl)) return toast.error("The booking link doesn't look like a web address");
    const badLink = site.links.find((link) => link.label.trim() && !safeUrl(link.url));
    if (badLink) return toast.error(`"${badLink.label}" doesn't have a valid web address`);

    setSaving(true);
    const result = await saveMiniSite(userId, site);
    setSaving(false);

    if ("message" in result) return toast.error(result.message);
    if (result.online) {
      toast.success(site.published ? "Saved. Your page is live." : "Saved as a draft.");
    } else {
      toast.success("Saved on this device", {
        description: "Only this browser can see it until the page is connected to your account.",
      });
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      toast.success("Link copied");
    } catch {
      toast.error("Couldn't copy. Select the link and copy it by hand.");
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-[#F4F5F2] font-jakarta">
        <PartnerSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white/80 backdrop-blur-sm border-b flex items-center justify-between gap-3 px-4 sm:px-6 sticky top-0 z-10">
            <div className="flex items-center gap-3 min-w-0">
              <SidebarTrigger />
              <span className="font-semibold truncate">Mini site</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="rounded-xl border-[#174D3A]/40 text-[#174D3A] hover:bg-[#174D3A]/5 hover:text-[#174D3A]"
                onClick={() => window.open(pageUrl, "_blank", "noopener")}
              >
                <ExternalLink className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Preview</span>
              </Button>
              <Button
                className="rounded-xl font-semibold text-white bg-[#174D3A] hover:bg-[#123E2F]"
                onClick={handleSave}
                disabled={saving}
              >
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Save
              </Button>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6">
            <div className="mx-auto max-w-2xl space-y-5">
              <div>
                <h1 className="font-outfit text-[28px] leading-tight font-semibold tracking-[-0.02em] text-[#0F2F25]">
                  Your mini site
                </h1>
                <p className="mt-1 text-[15px] text-neutral-600">
                  One link for your bio and messages: your booking button, your links, your policies, and a helper that answers guests' questions.
                </p>
              </div>

              <Section title="Your link" hint="Share this anywhere. Save first, then preview.">
                <div className="space-y-1.5">
                  <Label htmlFor="slug" className={LABEL}>Link name</Label>
                  <div className="flex items-center gap-2">
                    <span className="hidden sm:block shrink-0 text-sm text-neutral-500">{window.location.host}/p/</span>
                    <Input
                      id="slug"
                      value={site.slug}
                      onChange={(e) => set("slug", slugify(e.target.value.replace(/\s/g, "-")) || e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                      placeholder="your-retreat"
                      className={FIELD}
                    />
                    <Button type="button" variant="outline" className="h-12 rounded-xl shrink-0" onClick={copyLink} aria-label="Copy link">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-xl bg-neutral-100 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">Published</p>
                    <p className="text-xs text-neutral-500">When off, only you can open the page.</p>
                  </div>
                  <Switch
                    checked={site.published}
                    onCheckedChange={(checked) => set("published", checked)}
                    className="data-[state=checked]:bg-[#174D3A]"
                    aria-label="Published"
                  />
                </div>
              </Section>

              <Section title="Look" hint="Pick one of six layouts and a colour. Preview to see it on the real page.">
                <div className="space-y-1.5">
                  <p className={LABEL}>Layout</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {MINI_SITE_TEMPLATES.map((template) => {
                      const active = site.template === template.id;
                      const accent = accentOf(site);
                      return (
                        <button
                          key={template.id}
                          type="button"
                          onClick={() => set("template", template.id)}
                          aria-pressed={active}
                          className={`rounded-xl border-2 p-2.5 text-left transition-colors ${active ? "border-[#174D3A]" : "border-neutral-200 hover:border-neutral-300"}`}
                        >
                          <div
                            className="flex h-24 items-center justify-center rounded-lg bg-cover bg-center"
                            style={
                              template.id === "photo"
                                ? { backgroundImage: `url(${templatePhoto})` }
                                : { background: templateBackground(template.id, accent) }
                            }
                          >
                            <div className={`w-14 space-y-1 overflow-hidden bg-white p-1.5 ${template.id === "paper" ? "rounded-sm border border-[#E2D9C6]" : template.id === "clean" || template.id === "banner" ? "rounded-md border border-neutral-200" : "rounded-md shadow"}`}>
                              {template.id === "banner" && <div className="-mx-1.5 -mt-1.5 h-3 bg-cover bg-center" style={{ backgroundImage: `url(${templatePhoto})` }} />}
                              <div className="mx-auto h-3 w-3 rounded-full" style={{ background: accent }} />
                              <div className="h-1.5 rounded-sm" style={{ background: accent }} />
                              <div className="h-1.5 rounded-sm border" style={{ borderColor: accent }} />
                              <div className="h-1.5 rounded-sm border" style={{ borderColor: accent }} />
                            </div>
                          </div>
                          <p className="mt-2 text-sm font-semibold text-neutral-900">{template.name}</p>
                          <p className="text-xs text-neutral-500">{template.note}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className={LABEL}>Colour</p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {MINI_SITE_COLORS.map((color) => {
                      const active = accentOf(site).toLowerCase() === color.value.toLowerCase();
                      return (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => set("accentColor", color.value)}
                          aria-label={color.name}
                          aria-pressed={active}
                          title={color.name}
                          className={`h-9 w-9 rounded-full ring-offset-2 transition ${active ? "ring-2 ring-neutral-900" : "hover:ring-2 hover:ring-neutral-300"}`}
                          style={{ background: color.value }}
                        />
                      );
                    })}
                    <label className="ml-1 flex items-center gap-2 text-sm text-neutral-600">
                      <input
                        type="color"
                        value={accentOf(site)}
                        onChange={(e) => set("accentColor", e.target.value)}
                        aria-label="Your own colour"
                        className="h-9 w-9 cursor-pointer rounded-lg border border-neutral-300 bg-white p-0.5"
                      />
                      Your own
                    </label>
                  </div>
                  <p className="text-xs text-neutral-500">Darker colours work best, because button text is white.</p>
                </div>

                <div className="space-y-1.5">
                  <p className={LABEL}>Button shape</p>
                  <div className="flex flex-wrap gap-2.5">
                    {MINI_SITE_BUTTON_SHAPES.map((shape) => {
                      const active = (site.buttonShape ?? "rounded") === shape.id;
                      return (
                        <button
                          key={shape.id}
                          type="button"
                          onClick={() => set("buttonShape", shape.id)}
                          aria-pressed={active}
                          className={`h-11 px-6 text-sm font-semibold transition-colors ${shape.className} ${active ? "text-white" : "border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400"}`}
                          style={active ? { background: accentOf(site) } : undefined}
                        >
                          {shape.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Section>

              <Section title="About you" hint="Shown at the top of the page.">
                <div className="space-y-1.5">
                  <Label htmlFor="name" className={LABEL}>Retreat or business name</Label>
                  <Input
                    id="name"
                    value={site.name}
                    onChange={(e) => setSite({ ...site, name: e.target.value, slug: site.slug || slugify(e.target.value) })}
                    className={FIELD}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="location" className={LABEL}>Location</Label>
                    <Input id="location" value={site.location} onChange={(e) => set("location", e.target.value)} placeholder="City, country" className={FIELD} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="photo" className={LABEL}>Photo or logo address</Label>
                    <Input id="photo" value={site.photoUrl} onChange={(e) => set("photoUrl", e.target.value)} placeholder="https://" className={FIELD} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="tagline" className={LABEL}>One line about you</Label>
                  <Input id="tagline" value={site.tagline} maxLength={140} onChange={(e) => set("tagline", e.target.value)} className={FIELD} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="about" className={LABEL}>A little more</Label>
                  <Textarea id="about" rows={4} value={site.about} maxLength={1500} onChange={(e) => set("about", e.target.value)} className={AREA} />
                </div>
              </Section>

              <Section title="Booking button" hint="The big button at the top. Point it at your GoiRetreat listing or your own booking page.">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="bookingLabel" className={LABEL}>Button text</Label>
                    <Input id="bookingLabel" value={site.bookingLabel} maxLength={40} onChange={(e) => set("bookingLabel", e.target.value)} className={FIELD} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="bookingUrl" className={LABEL}>Booking link</Label>
                    <Input id="bookingUrl" value={site.bookingUrl} onChange={(e) => set("bookingUrl", e.target.value)} placeholder="https://" className={FIELD} />
                  </div>
                </div>
              </Section>

              <Section title="Links" hint="Anything else you want guests to find: dates, Instagram, a video, directions.">
                {site.links.map((link, i) => (
                  <div key={link.id} className="flex items-start gap-2">
                    <div className="grid flex-1 gap-2 sm:grid-cols-2">
                      <Input
                        value={link.label}
                        maxLength={60}
                        aria-label={`Link ${i + 1} text`}
                        placeholder="Text on the button"
                        onChange={(e) => set("links", site.links.map((l) => (l.id === link.id ? { ...l, label: e.target.value } : l)))}
                        className={FIELD}
                      />
                      <Input
                        value={link.url}
                        aria-label={`Link ${i + 1} address`}
                        placeholder="https://"
                        onChange={(e) => set("links", site.links.map((l) => (l.id === link.id ? { ...l, url: e.target.value } : l)))}
                        className={FIELD}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-12 w-12 shrink-0 rounded-xl text-neutral-500 hover:text-red-600"
                      aria-label={`Remove link ${i + 1}`}
                      onClick={() => set("links", site.links.filter((l) => l.id !== link.id))}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                {site.links.length < 12 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-xl border-dashed border-neutral-300 text-neutral-700"
                    onClick={() => set("links", [...site.links, { id: newId(), label: "", url: "" }])}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add a link
                  </Button>
                )}
              </Section>

              <Section title="Policies" hint="Write them in your own words. Guests can read them on the page, and the helper answers from them.">
                {site.policies.map((policy, i) => (
                  <div key={policy.id} className="space-y-2 rounded-xl border border-neutral-200 p-3">
                    <div className="flex items-center gap-2">
                      <Input
                        value={policy.title}
                        maxLength={60}
                        aria-label={`Policy ${i + 1} name`}
                        placeholder="Policy name, such as Cancellation"
                        onChange={(e) => set("policies", site.policies.map((p) => (p.id === policy.id ? { ...p, title: e.target.value } : p)))}
                        className={`${FIELD} font-semibold`}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        className="h-12 w-12 shrink-0 rounded-xl text-neutral-500 hover:text-red-600"
                        aria-label={`Remove policy ${i + 1}`}
                        onClick={() => set("policies", site.policies.filter((p) => p.id !== policy.id))}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <Textarea
                      rows={3}
                      value={policy.text}
                      maxLength={1500}
                      aria-label={`Policy ${i + 1} text`}
                      placeholder="What guests need to know"
                      onChange={(e) => set("policies", site.policies.map((p) => (p.id === policy.id ? { ...p, text: e.target.value } : p)))}
                      className={AREA}
                    />
                  </div>
                ))}
                {site.policies.length < 12 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-xl border-dashed border-neutral-300 text-neutral-700"
                    onClick={() => set("policies", [...site.policies, { id: newId(), title: "", text: "" }])}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add a policy
                  </Button>
                )}
              </Section>

              <Section title="Your AI helper" hint="A helper on your page that answers guests' general questions, day and night. It only uses what you've written here, and it never takes bookings or payments.">
                <div className="flex items-center justify-between gap-4 rounded-xl bg-neutral-100 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">Show the helper on my page</p>
                    <p className="text-xs text-neutral-500">Turn off if you'd rather guests contact you directly.</p>
                  </div>
                  <Switch
                    checked={site.assistantEnabled !== false}
                    onCheckedChange={(checked) => set("assistantEnabled", checked)}
                    className="data-[state=checked]:bg-[#174D3A]"
                    aria-label="Show the helper"
                  />
                </div>

                {site.assistantEnabled !== false && (
                  <>
                    <div className="space-y-1.5">
                      <p className={LABEL}>Start from a ready-made helper</p>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {ASSISTANT_PERSONAS.map((persona) => {
                          const active = site.assistantName === persona.name && site.assistantTone === persona.tone;
                          return (
                            <button
                              key={persona.name}
                              type="button"
                              onClick={() => setSite({ ...site, assistantName: persona.name, assistantTone: persona.tone, assistantGreeting: persona.greeting })}
                              aria-pressed={active}
                              className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-colors ${active ? "border-[#174D3A] bg-[#F3F8F5]" : "border-neutral-200 hover:border-neutral-300"}`}
                            >
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-outfit text-base font-semibold text-white" style={{ background: accentOf(site) }}>
                                {persona.name.charAt(0)}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-neutral-900">{persona.name}</span>
                                <span className="block text-xs text-neutral-500">{persona.role}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-neutral-500">Picking one fills in the name, the way it speaks and the first message. You can change any of them below.</p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="assistantName" className={LABEL}>Helper's name</Label>
                        <Input id="assistantName" value={site.assistantName} maxLength={30} onChange={(e) => set("assistantName", e.target.value)} className={FIELD} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="assistantTone" className={LABEL}>How it speaks</Label>
                        <select
                          id="assistantTone"
                          value={site.assistantTone ?? "warm"}
                          onChange={(e) => set("assistantTone", e.target.value as AssistantTone)}
                          className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-3 text-[15px] text-neutral-900 focus:border-[#174D3A] focus:outline-none focus:ring-1 focus:ring-[#174D3A]"
                        >
                          {ASSISTANT_TONES.map((tone) => (
                            <option key={tone.id} value={tone.id}>{tone.name}: {tone.note.charAt(0).toLowerCase() + tone.note.slice(1)}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="greeting" className={LABEL}>First message</Label>
                      <Input id="greeting" value={site.assistantGreeting} maxLength={200} onChange={(e) => set("assistantGreeting", e.target.value)} className={FIELD} />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="assistantFacts" className={LABEL}>Things the helper should know</Label>
                      <Textarea
                        id="assistantFacts"
                        rows={4}
                        value={site.assistantFacts ?? ""}
                        maxLength={1500}
                        onChange={(e) => set("assistantFacts", e.target.value)}
                        placeholder="Answers to questions you get asked a lot. For example: airport pickup costs $30, mats are provided, the nearest ATM is in the village."
                        className={AREA}
                      />
                      <p className="text-xs text-neutral-500">This isn't shown on your page. The helper uses it, together with your policies, to answer questions. If it doesn't know something, it tells guests to contact you.</p>
                    </div>

                    <div className="space-y-1.5">
                      <p className={LABEL}>Try it</p>
                      <div style={{ "--ms": accentOf(site) } as CSSProperties}>
                        <MiniSiteAssistant key={`${site.assistantName}-${site.assistantGreeting}`} site={site} />
                      </div>
                    </div>
                  </>
                )}
              </Section>

              <Section title="Contact" hint="Shown at the bottom of the page. Leave blank to hide.">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="contactEmail" className={LABEL}>Email</Label>
                    <Input id="contactEmail" type="email" value={site.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} className={FIELD} />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="whatsapp" className={LABEL}>WhatsApp number</Label>
                    <Input id="whatsapp" value={site.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} placeholder="With country code" className={FIELD} />
                  </div>
                </div>
              </Section>

              <div className="flex justify-end pb-8">
                <Button
                  className="h-12 px-7 rounded-xl text-base font-semibold text-white bg-[#174D3A] hover:bg-[#123E2F]"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Save mini site
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default ManageMiniSite;
