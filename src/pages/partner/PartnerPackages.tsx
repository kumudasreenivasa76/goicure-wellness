import { useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { CARD, FIELD, GREEN_BUTTON, HEADING, LABEL } from "@/components/partner/campaigns/shared";
import { ADD_ON_GROUPS, newId, useAddOns, usePackages, type AddOn, type AddOnGroup, type RetreatPackage } from "@/lib/guestPass";

const PILL = "rounded-full px-2.5 py-0.5 text-xs font-medium";
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

const emptyPackage = () => ({ id: "", name: "", price: "", per: "stay" as "stay" | "night", summary: "", includes: "" });
const emptyAddOn = () => ({ id: "", group: ADD_ON_GROUPS[0] as AddOnGroup, name: "", price: "" });

/** Packages guests can book and the extras they can add. */
const PartnerPackages = () => {
  const [tab, setTab] = useState<"packages" | "addons">("packages");
  const [packages, setPackages] = usePackages();
  const [addOns, setAddOns] = useAddOns();
  const [pkgForm, setPkgForm] = useState<ReturnType<typeof emptyPackage> | null>(null);
  const [addForm, setAddForm] = useState<ReturnType<typeof emptyAddOn> | null>(null);

  const savePackage = () => {
    if (!pkgForm) return;
    const price = Number(pkgForm.price);
    const includes = pkgForm.includes.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!pkgForm.name.trim()) return toast.error("Give the package a name");
    if (!price || price <= 0) return toast.error("Enter a price above zero");
    if (includes.length === 0) return toast.error("List at least one thing the package includes");
    const saved: RetreatPackage = {
      id: pkgForm.id || newId(), name: pkgForm.name.trim(), price, per: pkgForm.per,
      summary: pkgForm.summary.trim(), includes,
      active: packages.find((p) => p.id === pkgForm.id)?.active ?? true,
    };
    setPackages((prev) => (pkgForm.id ? prev.map((p) => (p.id === saved.id ? saved : p)) : [...prev, saved]));
    setPkgForm(null);
    toast.success("Package saved");
  };

  const saveAddOn = () => {
    if (!addForm) return;
    const price = Number(addForm.price);
    if (!addForm.name.trim()) return toast.error("Give the add-on a name");
    if (!price || price <= 0) return toast.error("Enter a price above zero");
    const saved: AddOn = {
      id: addForm.id || newId(), group: addForm.group, name: addForm.name.trim(), price,
      active: addOns.find((a) => a.id === addForm.id)?.active ?? true,
    };
    setAddOns((prev) => (addForm.id ? prev.map((a) => (a.id === saved.id ? saved : a)) : [...prev, saved]));
    setAddForm(null);
    toast.success("Add-on saved");
  };

  const removePackage = (p: RetreatPackage) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    setPackages((prev) => prev.filter((x) => x.id !== p.id));
  };
  const removeAddOn = (a: AddOn) => {
    if (!window.confirm(`Delete "${a.name}"?`)) return;
    setAddOns((prev) => prev.filter((x) => x.id !== a.id));
  };

  const tabs = [
    { id: "packages" as const, label: `Packages (${packages.length})` },
    { id: "addons" as const, label: `Add-ons (${addOns.length})` },
  ];

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader title="Packages and add-ons" subtitle="What guests can book, and the extras they can add" />
          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
                Preview: packages and add-ons are saved in this browser only. They do not yet appear on your public retreat pages or at checkout.
              </div>

              <div className="flex gap-6 border-b border-neutral-200">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn("-mb-px border-b-2 pb-3 text-sm font-medium", tab === t.id ? "border-[#174D3A] text-[#174D3A]" : "border-transparent text-neutral-500 hover:text-neutral-800")}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {tab === "packages" && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[13px] text-neutral-600">Guests choose one package when they book. Turn a package off to hide it without deleting it.</p>
                    <Button className={cn("h-9 rounded-lg", GREEN_BUTTON)} onClick={() => setPkgForm(emptyPackage())}><Plus className="mr-1.5 h-4 w-4" /> New package</Button>
                  </div>

                  {pkgForm && (
                    <section className={cn(CARD, "p-5")}>
                      <h2 className={HEADING}>{pkgForm.id ? "Edit package" : "New package"}</h2>
                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <div>
                          <label className={LABEL} htmlFor="pkg-name">Package name</label>
                          <Input id="pkg-name" className={FIELD} value={pkgForm.name} maxLength={80} onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })} placeholder="Premium Retreat Package" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className={LABEL} htmlFor="pkg-price">Price (USD)</label>
                            <Input id="pkg-price" type="number" min={1} className={FIELD} value={pkgForm.price} onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })} />
                          </div>
                          <div>
                            <label className={LABEL} htmlFor="pkg-per">Charged</label>
                            <select id="pkg-per" value={pkgForm.per} onChange={(e) => setPkgForm({ ...pkgForm, per: e.target.value as "stay" | "night" })} className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900">
                              <option value="stay">Per guest, whole stay</option>
                              <option value="night">Per guest, per night</option>
                            </select>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <label className={LABEL} htmlFor="pkg-summary">Short description</label>
                          <Input id="pkg-summary" className={FIELD} value={pkgForm.summary} maxLength={140} onChange={(e) => setPkgForm({ ...pkgForm, summary: e.target.value })} placeholder="Everything in Basic, plus spa sessions and premium meals" />
                        </div>
                        <div className="md:col-span-2">
                          <label className={LABEL} htmlFor="pkg-includes">What is included (one per line)</label>
                          <Textarea id="pkg-includes" className="mt-1.5 min-h-[120px] rounded-lg text-sm" value={pkgForm.includes} onChange={(e) => setPkgForm({ ...pkgForm, includes: e.target.value })} placeholder={"Accommodation\nStandard meals\nRetreat sessions\nWelcome kit"} />
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button className={cn("h-9 rounded-lg", GREEN_BUTTON)} onClick={savePackage}>Save package</Button>
                        <Button variant="outline" className="h-9 rounded-lg" onClick={() => setPkgForm(null)}>Cancel</Button>
                      </div>
                    </section>
                  )}

                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {packages.map((p) => (
                      <section key={p.id} className={cn(CARD, "flex flex-col p-5", !p.active && "opacity-70")}>
                        <div className="flex items-start justify-between gap-3">
                          <h2 className={HEADING}>{p.name}</h2>
                          <span className={cn(PILL, p.active ? "bg-[#E8F1ED] text-[#174D3A]" : "bg-neutral-100 text-neutral-600")}>{p.active ? "On sale" : "Hidden"}</span>
                        </div>
                        <p className="mt-2 font-outfit text-2xl font-semibold text-[#0F2F25]">{money(p.price)} <span className="font-jakarta text-xs font-normal text-neutral-500">per guest, {p.per === "stay" ? "whole stay" : "per night"}</span></p>
                        {p.summary && <p className="mt-1 text-[13px] text-neutral-600">{p.summary}</p>}
                        <ul className="mt-3 flex-1 list-disc space-y-1 pl-5 text-[13px] text-neutral-700">
                          {p.includes.map((item) => <li key={item} className="text-[13px]">{item}</li>)}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-neutral-100 pt-4">
                          <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setPkgForm({ id: p.id, name: p.name, price: String(p.price), per: p.per, summary: p.summary, includes: p.includes.join("\n") })}><Pencil className="mr-1.5 h-3.5 w-3.5" /> Edit</Button>
                          <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setPackages((prev) => prev.map((x) => (x.id === p.id ? { ...x, active: !x.active } : x)))}>{p.active ? "Hide" : "Put on sale"}</Button>
                          <Button variant="outline" className="h-8 rounded-lg text-[13px] text-red-700 hover:text-red-800" onClick={() => removePackage(p)} aria-label={`Delete ${p.name}`}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                      </section>
                    ))}
                    {packages.length === 0 && <p className="text-[13px] text-neutral-500">No packages yet. Add your first one.</p>}
                  </div>
                </>
              )}

              {tab === "addons" && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[13px] text-neutral-600">Extras a guest can add to any package when they book.</p>
                    <Button className={cn("h-9 rounded-lg", GREEN_BUTTON)} onClick={() => setAddForm(emptyAddOn())}><Plus className="mr-1.5 h-4 w-4" /> New add-on</Button>
                  </div>

                  {addForm && (
                    <section className={cn(CARD, "p-5")}>
                      <h2 className={HEADING}>{addForm.id ? "Edit add-on" : "New add-on"}</h2>
                      <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div>
                          <label className={LABEL} htmlFor="addon-group">Type</label>
                          <select id="addon-group" value={addForm.group} onChange={(e) => setAddForm({ ...addForm, group: e.target.value as AddOnGroup })} className="mt-1.5 h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900">
                            {ADD_ON_GROUPS.map((g) => <option key={g} value={g}>{g}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className={LABEL} htmlFor="addon-name">Name</label>
                          <Input id="addon-name" className={FIELD} value={addForm.name} maxLength={80} onChange={(e) => setAddForm({ ...addForm, name: e.target.value })} placeholder="Airport pickup" />
                        </div>
                        <div>
                          <label className={LABEL} htmlFor="addon-price">Price (USD)</label>
                          <Input id="addon-price" type="number" min={1} className={FIELD} value={addForm.price} onChange={(e) => setAddForm({ ...addForm, price: e.target.value })} />
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button className={cn("h-9 rounded-lg", GREEN_BUTTON)} onClick={saveAddOn}>Save add-on</Button>
                        <Button variant="outline" className="h-9 rounded-lg" onClick={() => setAddForm(null)}>Cancel</Button>
                      </div>
                    </section>
                  )}

                  <div className="grid gap-4 md:grid-cols-2">
                    {ADD_ON_GROUPS.map((group) => {
                      const items = addOns.filter((a) => a.group === group);
                      return (
                        <section key={group} className={CARD}>
                          <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5">
                            <h2 className={HEADING}>{group}</h2>
                            <button type="button" className="text-[13px] font-medium text-[#174D3A] hover:underline" onClick={() => setAddForm({ ...emptyAddOn(), group })}>Add</button>
                          </div>
                          {items.length === 0 ? (
                            <p className="px-5 py-4 text-[13px] text-neutral-500">Nothing here yet.</p>
                          ) : (
                            <ul className="divide-y divide-neutral-100">
                              {items.map((a) => (
                                <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                                  <div>
                                    <p className={cn("text-sm font-medium text-neutral-900", !a.active && "text-neutral-500 line-through")}>{a.name}</p>
                                    <p className="text-xs text-neutral-500">{money(a.price)}{!a.active && " · hidden"}</p>
                                  </div>
                                  <div className="flex gap-1.5">
                                    <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setAddForm({ id: a.id, group: a.group, name: a.name, price: String(a.price) })}>Edit</Button>
                                    <Button variant="outline" className="h-8 rounded-lg text-[13px]" onClick={() => setAddOns((prev) => prev.map((x) => (x.id === a.id ? { ...x, active: !x.active } : x)))}>{a.active ? "Hide" : "Show"}</Button>
                                    <Button variant="outline" className="h-8 rounded-lg text-[13px] text-red-700 hover:text-red-800" onClick={() => removeAddOn(a)} aria-label={`Delete ${a.name}`}><Trash2 className="h-3.5 w-3.5" /></Button>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          )}
                        </section>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PartnerPackages;
