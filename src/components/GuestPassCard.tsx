import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { downloadFile } from "@/lib/download";
import { QrImage, qrSvgFile } from "@/components/QrImage";
import { passText, readPassLog } from "@/lib/guestPass";

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

/** The traveler's digital guest pass for one booking: the QR code the host scans on arrival. */
export const GuestPassCard = ({ code, retreat, dates, room }: { code: string; retreat: string; dates: string; room: string }) => {
  // In this preview the host's scans are read from the same browser.
  const events = readPassLog().filter((e) => e.code === code);
  const checkedIn = events.some((e) => e.use === "Check-in");
  const checkedOut = events.some((e) => e.use === "Check-out");
  const status = checkedOut ? "Checked out" : checkedIn ? "Checked in" : "Ready to scan";

  return (
    <div className="flex flex-wrap items-start gap-6 px-5 py-5">
      <div className="flex flex-col items-center">
        <QrImage text={passText(code)} size={168} className="rounded-lg border border-neutral-200" />
        <p className="mt-2 font-mono text-sm font-semibold tracking-wider text-neutral-900">{code}</p>
      </div>
      <div className="min-w-[220px] flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-outfit text-base font-semibold text-[#0F2F25]">{retreat}</p>
          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${checkedIn && !checkedOut ? "bg-[#E8F1ED] text-[#174D3A]" : "bg-neutral-100 text-neutral-700"}`}>{status}</span>
        </div>
        <p className="mt-1 text-[13px] text-neutral-600">{dates} · {room}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-neutral-600">
          Show this code when you arrive and your host scans it to check you in. The same code is used for sessions, meals, activities and spa appointments during your stay. If it will not scan, tell the host the booking code under it.
        </p>
        <Button variant="outline" className="mt-3 h-8 rounded-lg text-[13px]" onClick={() => downloadFile(`${code}-guest-pass.svg`, qrSvgFile(passText(code)), "image/svg+xml")}>
          <Download className="mr-1.5 h-3.5 w-3.5" /> Save the code
        </Button>
        {events.length > 0 && (
          <ul className="mt-4 space-y-1 border-t border-neutral-100 pt-3">
            {events.slice(0, 6).map((e) => (
              <li key={e.id} className="text-xs text-neutral-600">{when(e.at)} · {e.use}{e.note && ` · ${e.note}`}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
