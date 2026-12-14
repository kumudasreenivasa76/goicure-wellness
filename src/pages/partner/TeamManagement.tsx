import { useState, type CSSProperties } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PartnerSidebar } from "@/components/partner/PartnerSidebar";
import { DashboardHeader } from "@/components/partner/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Check, Download, Loader2, Lock, Minus, Search, UserPlus } from "lucide-react";
import { type PlatformRole } from "@/types/permissions";
import {
  useOrgMembers, useInviteOrgMember, useUpdateOrgMember,
  useRemoveOrgMember, useAuditLogs, useCreateAuditLog,
} from "@/hooks/usePermissions";
import { useUserOrganization } from "@/hooks/useOrganization";
import { useFindUserByEmail } from "@/hooks/useDashboardData";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useOwnerPasswordCheck } from "@/components/partner/OwnerPasswordCheck";
import { isValidEmail } from "@/lib/passwordRules";
import { downloadCsv } from "@/lib/download";
import { cn } from "@/lib/utils";

type MemberStatus = "active" | "pending" | "suspended" | "expired";

interface Member {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: PlatformRole;
  status: MemberStatus;
  expiresAt?: string | null;
  joinedAt?: string | null;
}

interface LogEntry {
  id: string;
  action: string;
  date: string;
  detail: string;
}

const ROLES: { value: PlatformRole; label: string; summary: string }[] = [
  { value: "account_owner", label: "Owner", summary: "Can do everything, including payouts and the team." },
  { value: "retreat_manager", label: "Retreat manager", summary: "Runs retreats and bookings day to day." },
  { value: "content_editor", label: "Content editor", summary: "Edits retreat pages, photos and the mini site." },
  { value: "finance_manager", label: "Finance manager", summary: "Sees revenue and payouts. Can't change retreats." },
  { value: "facilitator", label: "Teacher or guide", summary: "Sees their own sessions and guest messages." },
  { value: "onsite_staff", label: "On-site staff", summary: "Sees who is arriving and messages guests." },
];

// What each role can do, in the order of the ROLES list above.
const ABILITIES: { name: string; allowed: boolean[] }[] = [
  { name: "Create and edit retreats", allowed: [true, true, true, false, false, false] },
  { name: "See and manage bookings", allowed: [true, true, false, false, false, true] },
  { name: "Message guests", allowed: [true, true, false, false, true, true] },
  { name: "Reply to reviews", allowed: [true, true, false, false, false, false] },
  { name: "See revenue and payouts", allowed: [true, false, false, true, false, false] },
  { name: "Change bank and payout details", allowed: [true, false, false, false, false, false] },
  { name: "Edit the mini site", allowed: [true, true, true, false, false, false] },
  { name: "Add or remove teammates", allowed: [true, false, false, false, false, false] },
];

const DURATIONS = [
  { value: "7", label: "7 days" },
  { value: "14", label: "14 days" },
  { value: "30", label: "30 days" },
  { value: "60", label: "60 days" },
  { value: "90", label: "90 days" },
];

const daysFromNow = (days: number) => new Date(Date.now() + days * 86400000).toISOString();

// Shown only in the demo account, so there is something to try.
const DEMO_MEMBERS: Member[] = [
  { id: "d1", name: "You", email: "demo@goiretreat.com", role: "account_owner", status: "active", joinedAt: daysFromNow(-400) },
  { id: "d2", name: "Meera Iyer", email: "meera@example.com", role: "retreat_manager", status: "active", joinedAt: daysFromNow(-210) },
  { id: "d3", name: "Tom Becker", email: "tom@example.com", role: "finance_manager", status: "active", joinedAt: daysFromNow(-95) },
  { id: "d4", name: "Lucia Rossi", email: "lucia@example.com", role: "facilitator", status: "active", expiresAt: daysFromNow(9), joinedAt: daysFromNow(-21) },
  { id: "d5", name: "", email: "kiran@example.com", role: "onsite_staff", status: "pending", joinedAt: daysFromNow(-2) },
];

const DEMO_LOG: LogEntry[] = [
  { id: "l1", action: "Teammate added", date: daysFromNow(-2), detail: "kiran@example.com as On-site staff" },
  { id: "l2", action: "Teammate added", date: daysFromNow(-21), detail: "lucia@example.com as Teacher or guide, for 30 days" },
  { id: "l3", action: "Role changed", date: daysFromNow(-60), detail: "tom@example.com is now Finance manager" },
];

const ACTION_LABELS: Record<string, string> = {
  member_invited: "Teammate added",
  member_removed: "Teammate removed",
  member_updated: "Teammate updated",
  role_changed: "Role changed",
  member_suspended: "Access paused",
  member_reactivated: "Access resumed",
};

const STATUS: Record<MemberStatus, { text: string; className: string }> = {
  active: { text: "Active", className: "bg-[#E8F1ED] text-[#174D3A]" },
  pending: { text: "Hasn't accepted yet", className: "bg-amber-50 text-amber-800" },
  suspended: { text: "Paused", className: "bg-neutral-100 text-neutral-600" },
  expired: { text: "Access ended", className: "bg-neutral-100 text-neutral-600" },
};

const CARD = "rounded-xl border border-neutral-200 bg-white";
const HEADING = "font-outfit text-[15px] font-semibold text-[#0F2F25]";
const LABEL = "text-[13px] font-medium text-neutral-800";
const GREEN_BUTTON = "bg-[#174D3A] text-white hover:bg-[#123E2F]";
const TH = "px-4 py-2.5 text-left text-xs font-medium text-neutral-500";

const roleLabel = (role: string) => ROLES.find((r) => r.value === role)?.label ?? role.replace(/_/g, " ");
const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const daysUntil = (iso: string) => Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000);
const initials = (member: Member) => (member.name || member.email).slice(0, 2).toUpperCase();

type TabId = "people" | "roles" | "history";

const TeamManagement = () => {
  const { isDemo: demoAccount } = useAuth();
  const [tab, setTab] = useState<TabId>("people");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<Member | null>(null);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ email: "", role: "onsite_staff" as PlatformRole, temporary: false, duration: "30" });
  const [formError, setFormError] = useState("");

  const [demoMembers, setDemoMembers] = useState<Member[]>(DEMO_MEMBERS);
  const [demoLog, setDemoLog] = useState<LogEntry[]>(DEMO_LOG);

  const { data: organization, isLoading: orgLoading } = useUserOrganization();
  // The demo account, and accounts that haven't finished setting up, get
  // sample teammates to try the page with. Nothing is saved in that case.
  const isDemo = demoAccount || (!orgLoading && !organization?.id);
  const { data: rawMembers = [], isLoading: membersLoading, refetch } = useOrgMembers(organization?.id);
  const { data: rawLogs = [] } = useAuditLogs({ resourceType: "organization_member" });
  const { data: foundUser, isLoading: findingUser } = useFindUserByEmail(demoAccount ? "" : form.email);

  const inviteMember = useInviteOrgMember();
  const updateMember = useUpdateOrgMember();
  const removeMember = useRemoveOrgMember();
  const createAuditLog = useCreateAuditLog();
  const { confirmOwner, ownerPasswordDialog } = useOwnerPasswordCheck(organization?.owner_id);

  const members: Member[] = isDemo
    ? demoMembers
    : (rawMembers as any[]).map((m) => ({
        id: m.id,
        name: m.profiles?.full_name || "",
        email: m.profiles?.email || "",
        avatar: m.profiles?.avatar_url || undefined,
        role: m.role,
        status: m.status,
        expiresAt: m.expires_at,
        joinedAt: m.created_at,
      }));

  const logs: LogEntry[] = isDemo
    ? demoLog
    : (rawLogs as any[]).map((log) => ({
        id: log.id,
        action: ACTION_LABELS[log.action] ?? log.action.replace(/_/g, " "),
        date: log.created_at,
        detail: [log.new_value?.email, log.new_value?.role && `as ${roleLabel(log.new_value.role)}`].filter(Boolean).join(" "),
      }));

  const loading = !isDemo && (orgLoading || membersLoading);

  const visible = members.filter((m) => {
    const query = search.trim().toLowerCase();
    return (!query || m.name.toLowerCase().includes(query) || m.email.toLowerCase().includes(query))
      && (roleFilter === "all" || m.role === roleFilter)
      && (statusFilter === "all" || m.status === statusFilter);
  });

  const endingSoon = members.filter((m) => m.expiresAt && m.status === "active" && daysUntil(m.expiresAt) <= 14 && daysUntil(m.expiresAt) >= 0);
  const filtersOn = search !== "" || roleFilter !== "all" || statusFilter !== "all";

  const addDemoLog = (action: string, detail: string) =>
    setDemoLog((prev) => [{ id: `l${Date.now()}`, action, date: new Date().toISOString(), detail }, ...prev]);

  const recordLog = async (action: string, value: Record<string, unknown>) => {
    try {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await createAuditLog.mutateAsync({ user_id: data.user.id, action, resource_type: "organization_member", new_value: value } as any);
      }
    } catch {
      // The change itself succeeded; a missing history entry is not worth failing over.
    }
  };

  const openAdd = () => {
    setForm({ email: "", role: "onsite_staff", temporary: false, duration: "30" });
    setFormError("");
    setAddOpen(true);
  };

  const handleAdd = async () => {
    const email = form.email.trim().toLowerCase();
    if (!isValidEmail(email)) { setFormError("Enter a full email address, like name@example.com."); return; }
    if (members.some((m) => m.email.toLowerCase() === email)) { setFormError("This person is already on your team."); return; }
    if (!isDemo && !foundUser?.id) { setFormError("Nobody has signed up with this email yet. Ask them to create a GoiRetreat account first, then add them here."); return; }
    setFormError("");

    if (!(await confirmOwner("add a teammate"))) return;
    const expiresAt = form.temporary ? daysFromNow(parseInt(form.duration, 10)) : undefined;
    const detail = `${email} as ${roleLabel(form.role)}${form.temporary ? `, for ${form.duration} days` : ""}`;

    if (isDemo) {
      setDemoMembers((prev) => [...prev, { id: `d${Date.now()}`, name: "", email, role: form.role, status: "pending", expiresAt, joinedAt: new Date().toISOString() }]);
      addDemoLog("Teammate added", detail);
      toast.success(`${email} added. They'll show as active once they accept.`);
      setAddOpen(false);
      return;
    }

    setBusy(true);
    try {
      await inviteMember.mutateAsync({ organizationId: organization!.id, userId: foundUser!.id, role: form.role, expiresAt });
      await recordLog("member_invited", { email, role: form.role });
      toast.success(`${email} added to your team`);
      setAddOpen(false);
      refetch();
    } catch (error: any) {
      toast.error(error?.message || "Couldn't add this teammate. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const handleRoleChange = async (member: Member, role: PlatformRole) => {
    if (role === member.role) return;
    if (!(await confirmOwner("change a teammate's role"))) return;

    if (isDemo) {
      setDemoMembers((prev) => prev.map((m) => (m.id === member.id ? { ...m, role } : m)));
      addDemoLog("Role changed", `${member.email} is now ${roleLabel(role)}`);
      toast.success(`${member.name || member.email} is now ${roleLabel(role)}`);
      return;
    }
    try {
      await updateMember.mutateAsync({ memberId: member.id, role });
      await recordLog("role_changed", { email: member.email, role });
      toast.success(`${member.name || member.email} is now ${roleLabel(role)}`);
      refetch();
    } catch (error: any) {
      toast.error(error?.message || "Couldn't change the role. Please try again.");
    }
  };

  const handlePause = async (member: Member, pause: boolean) => {
    if (!(await confirmOwner(pause ? "pause a teammate's access" : "give a teammate access again"))) return;
    const status: MemberStatus = pause ? "suspended" : "active";

    if (isDemo) {
      setDemoMembers((prev) => prev.map((m) => (m.id === member.id ? { ...m, status } : m)));
      addDemoLog(pause ? "Access paused" : "Access resumed", member.email);
      toast.success(pause ? `${member.name || member.email} can no longer sign in` : `${member.name || member.email} can sign in again`);
      return;
    }
    try {
      await updateMember.mutateAsync({ memberId: member.id, status: status as "active" | "suspended" });
      await recordLog(pause ? "member_suspended" : "member_reactivated", { email: member.email });
      toast.success(pause ? `${member.name || member.email} can no longer sign in` : `${member.name || member.email} can sign in again`);
      refetch();
    } catch (error: any) {
      toast.error(error?.message || "Couldn't update access. Please try again.");
    }
  };

  const handleRemove = async () => {
    const member = removeTarget;
    if (!member) return;
    setRemoveTarget(null);
    if (!(await confirmOwner("remove a teammate"))) return;

    if (isDemo) {
      setDemoMembers((prev) => prev.filter((m) => m.id !== member.id));
      addDemoLog("Teammate removed", member.email);
      toast.success(`${member.name || member.email} removed from your team`);
      return;
    }
    try {
      await removeMember.mutateAsync(member.id);
      await recordLog("member_removed", { email: member.email });
      toast.success(`${member.name || member.email} removed from your team`);
      refetch();
    } catch (error: any) {
      toast.error(error?.message || "Couldn't remove this teammate. Please try again.");
    }
  };

  const exportTeam = () => {
    if (!visible.length) { toast.error("There is nobody to download"); return; }
    downloadCsv("team.csv", ["Name", "Email", "Role", "Status", "Access ends", "Added"],
      visible.map((m) => [m.name, m.email, roleLabel(m.role), STATUS[m.status]?.text ?? m.status, m.expiresAt ? m.expiresAt.slice(0, 10) : "", m.joinedAt ? m.joinedAt.slice(0, 10) : ""]));
    toast.success("Saved team.csv");
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: "people", label: "People" },
    { id: "roles", label: "What each role can do" },
    { id: "history", label: "History" },
  ];

  const emailLooksRight = isValidEmail(form.email.trim());

  return (
    <SidebarProvider>
      <div
        className="min-h-screen flex w-full bg-neutral-50 font-jakarta text-sm"
        style={{ "--primary": "159 54% 20%", "--ring": "159 54% 20%" } as CSSProperties}
      >
        <PartnerSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardHeader
            title="Team"
            subtitle="Who can sign in to your account and what they can do"
            actions={
              <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={openAdd}>
                <UserPlus className="mr-1.5 h-4 w-4" /> Add a teammate
              </Button>
            }
          />

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl space-y-5">
              <div className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-white px-4 py-3">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#174D3A]" />
                <p className="text-sm text-neutral-700">
                  To keep your account safe, adding someone, changing a role, pausing access or removing someone always asks for the owner's password.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { label: "People on your team", value: members.length, hint: "Including you" },
                  { label: "Active", value: members.filter((m) => m.status === "active").length, hint: "Can sign in today" },
                  { label: "Haven't accepted yet", value: members.filter((m) => m.status === "pending").length, hint: "Added but not signed in" },
                  { label: "Access ending soon", value: endingSoon.length, hint: "In the next 14 days" },
                ].map((item) => (
                  <div key={item.label} className={cn(CARD, "p-4")}>
                    <p className="text-[13px] text-neutral-500">{item.label}</p>
                    <p className="mt-1 font-outfit text-2xl font-semibold text-[#0F2F25]">{item.value}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{item.hint}</p>
                  </div>
                ))}
              </div>

              <section className={CARD}>
                <div className="flex gap-6 overflow-x-auto border-b border-neutral-200 px-5 pt-3">
                  {tabs.map((t) => (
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

                {tab === "people" && (
                  <>
                    <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 px-5 py-3">
                      <div className="relative min-w-[200px] flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email" className="h-9 rounded-lg pl-9 text-sm" />
                      </div>
                      <Select value={roleFilter} onValueChange={setRoleFilter}>
                        <SelectTrigger className="h-9 w-[170px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all" className="text-sm">All roles</SelectItem>
                          {ROLES.map((r) => <SelectItem key={r.value} value={r.value} className="text-sm">{r.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="h-9 w-[180px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all" className="text-sm">Any status</SelectItem>
                          <SelectItem value="active" className="text-sm">Active</SelectItem>
                          <SelectItem value="pending" className="text-sm">Hasn't accepted yet</SelectItem>
                          <SelectItem value="suspended" className="text-sm">Paused</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={exportTeam}>
                        <Download className="mr-2 h-4 w-4" /> Download
                      </Button>
                    </div>

                    {loading && (
                      <div className="flex justify-center py-14"><Loader2 className="h-6 w-6 animate-spin text-[#174D3A]" /></div>
                    )}

                    {!loading && (
                      <ul className="divide-y divide-neutral-100">
                        {visible.map((member) => {
                          const isOwner = member.role === "account_owner";
                          const status = STATUS[member.status] ?? { text: member.status, className: "bg-neutral-100 text-neutral-600" };
                          const ends = member.expiresAt ? daysUntil(member.expiresAt) : null;
                          return (
                            <li key={member.id} className="flex flex-col gap-3 px-5 py-3.5 text-sm lg:flex-row lg:items-center">
                              <div className="flex min-w-0 flex-1 items-center gap-3">
                                <Avatar className="h-9 w-9 shrink-0">
                                  <AvatarImage src={member.avatar} />
                                  <AvatarFallback className="bg-[#E8F1ED] text-xs font-medium text-[#174D3A]">{initials(member)}</AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                  <p className="truncate font-medium text-neutral-900">{member.name || member.email}</p>
                                  <p className="truncate text-xs text-neutral-500">
                                    {member.name ? member.email : "Name appears once they sign in"}
                                    {ends !== null && ends >= 0 && ` · access ends in ${ends} ${ends === 1 ? "day" : "days"}`}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <span className={cn("inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", status.className)}>{status.text}</span>
                                {isOwner ? (
                                  <p className="w-[170px] px-3 text-sm text-neutral-700">Owner</p>
                                ) : (
                                  <Select value={member.role} onValueChange={(v) => handleRoleChange(member, v as PlatformRole)}>
                                    <SelectTrigger className="h-9 w-[170px] rounded-lg text-sm" aria-label={`Role for ${member.email}`}><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                      {ROLES.filter((r) => r.value !== "account_owner").map((r) => (
                                        <SelectItem key={r.value} value={r.value} className="text-sm">{r.label}</SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                )}
                                {!isOwner && (
                                  <>
                                    {member.status === "active" && (
                                      <Button variant="outline" className="h-9 rounded-lg text-[13px]" onClick={() => handlePause(member, true)}>Pause</Button>
                                    )}
                                    {member.status === "suspended" && (
                                      <Button variant="outline" className="h-9 rounded-lg text-[13px]" onClick={() => handlePause(member, false)}>Resume</Button>
                                    )}
                                    <Button variant="ghost" className="h-9 rounded-lg text-[13px] text-red-700 hover:bg-red-50 hover:text-red-800" onClick={() => setRemoveTarget(member)}>Remove</Button>
                                  </>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {!loading && visible.length === 0 && (
                      <div className="px-5 py-14 text-center">
                        <p className="text-sm text-neutral-600">
                          {filtersOn
                            ? "Nobody matches your search or filters."
                            : "It's just you so far. Add a teammate to share the work."}
                        </p>
                        {filtersOn && (
                          <Button variant="outline" className="mt-3 h-9 rounded-lg text-sm" onClick={() => { setSearch(""); setRoleFilter("all"); setStatusFilter("all"); }}>Clear filters</Button>
                        )}
                        {!filtersOn && (
                          <Button className={cn("mt-3 h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={openAdd}>Add a teammate</Button>
                        )}
                      </div>
                    )}
                  </>
                )}

                {tab === "roles" && (
                  <div className="p-5">
                    <h2 className={HEADING}>What each role can do</h2>
                    <p className="text-[13px] text-neutral-500">Give people the smallest role that lets them do their job. You can change it any time.</p>
                    <div className="mt-4 overflow-x-auto rounded-lg border border-neutral-200">
                      <table className="w-full min-w-[760px]">
                        <thead className="border-b border-neutral-200 bg-neutral-50">
                          <tr>
                            <th className={TH}>&nbsp;</th>
                            {ROLES.map((r) => <th key={r.value} className={cn(TH, "text-center text-neutral-800")}>{r.label}</th>)}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                          {ABILITIES.map((ability) => (
                            <tr key={ability.name}>
                              <td className="px-4 py-2.5 text-sm text-neutral-800">{ability.name}</td>
                              {ability.allowed.map((yes, index) => (
                                <td key={index} className="px-4 py-2.5 text-center">
                                  {yes
                                    ? <Check className="mx-auto h-4 w-4 text-[#174D3A]" aria-label="Yes" />
                                    : <Minus className="mx-auto h-4 w-4 text-neutral-300" aria-label="No" />}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <dl className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
                      {ROLES.map((r) => (
                        <div key={r.value} className="text-sm">
                          <dt className="font-medium text-neutral-900">{r.label}</dt>
                          <dd className="text-neutral-600">{r.summary}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {tab === "history" && (
                  <div>
                    <div className="px-5 pt-5">
                      <h2 className={HEADING}>Changes to your team</h2>
                      <p className="text-[13px] text-neutral-500">A record of who was added, changed or removed, newest first.</p>
                    </div>
                    <ul className="mt-3 divide-y divide-neutral-100 border-t border-neutral-100">
                      {logs.map((log) => (
                        <li key={log.id} className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3 text-sm">
                          <p className="text-neutral-800"><span className="text-sm font-medium text-neutral-900">{log.action}</span>{log.detail && `: ${log.detail}`}</p>
                          <p className="text-xs text-neutral-500">{formatDate(log.date)}</p>
                        </li>
                      ))}
                    </ul>
                    {logs.length === 0 && <p className="px-5 py-14 text-center text-sm text-neutral-600">Nothing has changed yet.</p>}
                  </div>
                )}
              </section>

              {isDemo && (
                <p className="text-xs text-neutral-500">
                  {demoAccount
                    ? "You're in the demo account, so these are sample teammates. Changes here aren't saved. The demo password is Demo@1234."
                    : "These are sample teammates so you can see how the page works. Your real team will show here once your account is set up."}
                </p>
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Add a teammate */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto font-jakarta text-sm sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">Add a teammate</DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">
              They sign in with their own email and password. They never see yours.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label htmlFor="team-email" className={LABEL}>Their email</label>
              <Input
                id="team-email"
                type="email"
                value={form.email}
                onChange={(e) => { setForm({ ...form, email: e.target.value }); setFormError(""); }}
                placeholder="name@example.com"
                className="mt-1.5 h-10 rounded-lg text-sm"
              />
              {!isDemo && emailLooksRight && !formError && (
                <p className={cn("mt-1.5 text-xs", findingUser ? "text-neutral-500" : foundUser ? "text-[#174D3A]" : "text-amber-700")}>
                  {findingUser
                    ? "Checking…"
                    : foundUser
                      ? `Found ${foundUser.full_name || foundUser.email}.`
                      : "Nobody has signed up with this email yet. They need a GoiRetreat account first."}
                </p>
              )}
              {formError && <p className="mt-1.5 text-xs text-red-700">{formError}</p>}
            </div>

            <div>
              <p className={LABEL}>Their role</p>
              <div className="mt-1.5 space-y-2">
                {ROLES.filter((r) => r.value !== "account_owner").map((r) => {
                  const active = form.role === r.value;
                  return (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setForm({ ...form, role: r.value })}
                      aria-pressed={active}
                      className={cn("flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors", active ? "border-[#174D3A] bg-[#F3F8F5]" : "border-neutral-200 hover:border-neutral-300")}
                    >
                      <span className={cn("mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border", active ? "border-[#174D3A]" : "border-neutral-300")}>
                        {active && <span className="h-2 w-2 rounded-full bg-[#174D3A]" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-neutral-900">{r.label}</span>
                        <span className="block text-[13px] text-neutral-600">{r.summary}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg border border-neutral-200 px-3 py-2.5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-neutral-900">Temporary access</p>
                  <p className="text-[13px] text-neutral-600">For a guest teacher or seasonal help. Access ends by itself.</p>
                </div>
                <Switch checked={form.temporary} onCheckedChange={(checked) => setForm({ ...form, temporary: checked })} aria-label="Temporary access" />
              </div>
              {form.temporary && (
                <div className="mt-3">
                  <label className={LABEL}>Ends after</label>
                  <Select value={form.duration} onValueChange={(v) => setForm({ ...form, duration: v })}>
                    <SelectTrigger className="mt-1.5 h-10 w-[160px] rounded-lg text-sm"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {DURATIONS.map((d) => <SelectItem key={d.value} value={d.value} className="text-sm">{d.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={handleAdd} disabled={busy}>
              {busy && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />} Add teammate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Remove */}
      <Dialog open={!!removeTarget} onOpenChange={(isOpen) => !isOpen && setRemoveTarget(null)}>
        <DialogContent className="font-jakarta text-sm sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-outfit text-lg text-[#0F2F25]">Remove {removeTarget?.name || removeTarget?.email}?</DialogTitle>
            <DialogDescription className="text-sm text-neutral-600">
              They'll lose access to your account straight away. Their own GoiRetreat login isn't deleted, and you can add them again later. If you only need a break, use Pause instead.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" className="h-9 rounded-lg text-sm" onClick={() => setRemoveTarget(null)}>Keep</Button>
            <Button className="h-9 rounded-lg bg-red-600 text-sm text-white hover:bg-red-700" onClick={handleRemove}>Remove</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {ownerPasswordDialog}
    </SidebarProvider>
  );
};

export default TeamManagement;
