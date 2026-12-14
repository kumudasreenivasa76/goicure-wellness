import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Download, ExternalLink, FileText, Link2, Loader2, Mail, MessageCircle, Share2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { fileSize, loadLocalFile, removeLocalFile, saveLocalFile, type LocalFile } from "@/lib/localFile";
import { BUSINESS_NAME, CARD, GREEN_BUTTON, HEADING, LABEL, copyText, formatDate } from "./shared";
import { SendToGuest } from "./SendToGuest";

const FILE_KEY = "brochure";
export const BROCHURE_LINK_KEY = "goiretreat-brochure-link";
const TYPES = ["application/pdf", "image/png", "image/jpeg", "image/webp"];
const MAX_BYTES = 10 * 1024 * 1024;
const OUTLINE = "flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50";

interface SavedLink { name: string; url: string; path: string; madeOn: string }

export const loadBrochureLink = (): SavedLink | null => {
  try {
    const saved = JSON.parse(localStorage.getItem(BROCHURE_LINK_KEY) ?? "null");
    return saved && typeof saved.url === "string" ? saved : null;
  } catch {
    return null;
  }
};

/** Upload a brochure you already have (PDF or picture), then share it. */
export function BrochureUpload() {
  const [file, setFile] = useState<LocalFile | null>(null);
  const [fileUrl, setFileUrl] = useState("");
  const [link, setLink] = useState<SavedLink | null>(loadBrochureLink);
  const [note, setNote] = useState(`Here is our brochure with the dates, prices and what's included. Reply to this message if you have any questions.\n\n${BUSINESS_NAME}`);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const picker = useRef<HTMLInputElement>(null);

  useEffect(() => { loadLocalFile(FILE_KEY).then(setFile); }, []);

  useEffect(() => {
    if (!file) { setFileUrl(""); return; }
    const url = URL.createObjectURL(file.blob);
    setFileUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const saveLink = (next: SavedLink | null) => {
    setLink(next);
    if (next) localStorage.setItem(BROCHURE_LINK_KEY, JSON.stringify(next)); else localStorage.removeItem(BROCHURE_LINK_KEY);
  };

  const accept = async (picked: File | undefined) => {
    if (!picked) return;
    if (!TYPES.includes(picked.type)) return void toast.error("Choose a PDF, JPG, PNG or WebP file.");
    if (picked.size > MAX_BYTES) return void toast.error(`That file is ${fileSize(picked.size)}. The limit is 10 MB.`);
    try {
      setFile(await saveLocalFile(FILE_KEY, picked));
      if (link) toast.message("Your old link still opens the old file. Make a new link for this one.");
      else toast.success("Brochure added");
    } catch {
      toast.error("Couldn't save the file in this browser. Check that private browsing is off and try again.");
    }
  };

  const remove = async () => {
    await removeLocalFile(FILE_KEY);
    setFile(null);
    toast.success("Brochure removed from this device");
  };

  const asFile = () => (file ? new File([file.blob], file.name, { type: file.type }) : null);
  const canShareFile = (() => {
    const f = asFile();
    try { return !!f && !!navigator.canShare && navigator.canShare({ files: [f] }); } catch { return false; }
  })();

  const shareFile = async () => {
    const f = asFile();
    if (!f) return;
    try { await navigator.share({ files: [f], title: f.name, text: note }); } catch { /* closed without sharing */ }
  };

  const makeLink = async () => {
    if (!file) return;
    setBusy(true);
    try {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user.id;
      if (!userId) {
        toast.error("Sign in with your partner account to make a link. Until then you can download the file and attach it yourself.");
        return;
      }
      const safeName = file.name.replace(/[^a-z0-9.]+/gi, "-").toLowerCase();
      const path = `brochures/${userId}/${Date.now()}-${safeName}`;
      const { error } = await supabase.storage.from("retreat-images").upload(path, file.blob, { contentType: file.type });
      if (error) throw error;
      const url = supabase.storage.from("retreat-images").getPublicUrl(path).data.publicUrl;
      saveLink({ name: file.name, url, path, madeOn: new Date().toISOString() });
      toast.success("Link ready to share");
    } catch {
      toast.error("Couldn't make a link just now. You can still download the file and attach it to your message.");
    } finally {
      setBusy(false);
    }
  };

  const forgetLink = async () => {
    if (!link) return;
    const { error } = await supabase.storage.from("retreat-images").remove([link.path]);
    saveLink(null);
    if (error) toast.message("Link removed from this page. People who already have it may still be able to open the file.");
    else toast.success("Link removed");
  };

  const copy = async (text: string, done: string) => {
    if (await copyText(text)) toast.success(done); else toast.error("Couldn't copy. Select the text and copy it yourself.");
  };

  const shareText = link ? `${note}\n\n${link.url}` : note;
  const subject = `${BUSINESS_NAME} brochure`;

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <div className="space-y-5">
        <section className={cn(CARD, "p-5")}>
          <h2 className={HEADING}>Your brochure file</h2>
          <p className="text-[13px] text-neutral-500">A PDF or a picture, up to 10 MB. It's kept on this device until you remove it.</p>

          <input ref={picker} type="file" accept={TYPES.join(",")} className="hidden" onChange={(e) => { accept(e.target.files?.[0]); e.target.value = ""; }} />

          {!file ? (
            <button
              type="button"
              onClick={() => picker.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); accept(e.dataTransfer.files?.[0]); }}
              className={cn("mt-3 flex w-full flex-col items-center gap-2 rounded-lg border border-dashed px-4 py-10 text-center transition-colors", dragging ? "border-[#174D3A] bg-[#F3F8F5]" : "border-neutral-300 hover:border-neutral-400")}
            >
              <Upload className="h-5 w-5 text-neutral-500" />
              <span className="text-sm font-medium text-neutral-900">Choose a file or drop it here</span>
              <span className="text-xs text-neutral-500">PDF, JPG, PNG or WebP</span>
            </button>
          ) : (
            <div className="mt-3 rounded-lg border border-neutral-200 p-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100"><FileText className="h-5 w-5 text-neutral-600" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-neutral-900">{file.name}</p>
                  <p className="text-xs text-neutral-500">{fileSize(file.size)} · added {formatDate(file.savedAt)}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={fileUrl} download={file.name} className={OUTLINE}><Download className="h-4 w-4" /> Download</a>
                <a href={fileUrl} target="_blank" rel="noreferrer" className={OUTLINE}><ExternalLink className="h-4 w-4" /> Open</a>
                <button type="button" onClick={() => picker.current?.click()} className={OUTLINE}><Upload className="h-4 w-4" /> Replace</button>
                <button type="button" onClick={remove} className={cn(OUTLINE, "text-red-700 hover:bg-red-50")}><Trash2 className="h-4 w-4" /> Remove</button>
              </div>
            </div>
          )}
        </section>

        {file && (
          <section className={cn(CARD, "space-y-4 p-5")}>
            <div>
              <h2 className={HEADING}>Share it</h2>
              <p className="text-[13px] text-neutral-500">Messages open in your own apps. Nothing is sent from here.</p>
            </div>

            <div>
              <label htmlFor="bu-note" className={LABEL}>Message to go with it</label>
              <Textarea id="bu-note" value={note} onChange={(e) => setNote(e.target.value)} className="mt-1.5 min-h-[90px] rounded-lg text-sm" />
            </div>

            {canShareFile && (
              <div>
                <Button className={cn("h-9 rounded-lg text-sm", GREEN_BUTTON)} onClick={shareFile}><Share2 className="mr-1.5 h-4 w-4" /> Share the file</Button>
                <p className="mt-1.5 text-xs text-neutral-500">Opens your device's share menu with the file attached.</p>
              </div>
            )}

            <div className="border-t border-neutral-100 pt-4">
              <p className={LABEL}>Share with a link</p>
              {!link ? (
                <>
                  <p className="mt-1 text-[13px] text-neutral-500">Puts a copy of the file online and gives you a link. Anyone who has the link can open it, so only use this for brochures you are happy to make public.</p>
                  <Button variant="outline" className="mt-2 h-9 rounded-lg bg-white text-sm" disabled={busy} onClick={makeLink}>
                    {busy ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Link2 className="mr-1.5 h-4 w-4" />} {busy ? "Making the link…" : "Make a link"}
                  </Button>
                </>
              ) : (
                <>
                  <div className="mt-1.5 flex gap-2">
                    <Input readOnly value={link.url} onFocus={(e) => e.target.select()} className="h-9 rounded-lg text-sm" aria-label="Brochure link" />
                    <Button variant="outline" className="h-9 shrink-0 rounded-lg bg-white text-sm" onClick={() => copy(link.url, "Link copied")}><Copy className="mr-1.5 h-4 w-4" /> Copy</Button>
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-500">For {link.name}, made {formatDate(link.madeOn)}. Anyone with the link can open it.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noreferrer" className={OUTLINE}><MessageCircle className="h-4 w-4" /> WhatsApp</a>
                    <a href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(shareText)}`} className={OUTLINE}><Mail className="h-4 w-4" /> Email</a>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link.url)}`} target="_blank" rel="noreferrer" className={OUTLINE}>Facebook</a>
                    <a href={`https://t.me/share/url?url=${encodeURIComponent(link.url)}&text=${encodeURIComponent(note)}`} target="_blank" rel="noreferrer" className={OUTLINE}>Telegram</a>
                    <button type="button" onClick={() => copy(shareText, "Message and link copied")} className={OUTLINE}><Copy className="h-4 w-4" /> Copy message and link</button>
                  </div>
                  <button type="button" onClick={forgetLink} className="mt-3 text-[13px] font-medium text-red-700 underline underline-offset-2">Remove this link</button>
                </>
              )}
            </div>

            <div className="border-t border-neutral-100 pt-4">
              <SendToGuest subject={subject} text={shareText} />
              {!link && <p className="mt-1.5 text-xs text-neutral-500">Without a link, download the file first and attach it to the message yourself. Email and WhatsApp links can't attach files on their own.</p>}
            </div>
          </section>
        )}
      </div>

      <section className={cn(CARD, "h-fit overflow-hidden")}>
        <div className="border-b border-neutral-200 px-5 py-4"><h2 className={HEADING}>Preview</h2></div>
        {!file && <p className="px-5 py-16 text-center text-sm text-neutral-500">Your brochure will show here once you add it.</p>}
        {file && fileUrl && (file.type === "application/pdf"
          ? <iframe src={fileUrl} title={file.name} className="h-[640px] w-full" />
          : <img src={fileUrl} alt={file.name} className="mx-auto max-h-[720px] w-auto max-w-full" />)}
      </section>
    </div>
  );
}
