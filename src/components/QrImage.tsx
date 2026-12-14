import { useMemo } from "react";
import { qrPath } from "@/lib/qr";

/** Draws a QR code for a short piece of text. */
export const QrImage = ({ text, size = 200, className }: { text: string; size?: number; className?: string }) => {
  const qr = useMemo(() => {
    try {
      return qrPath(text);
    } catch {
      return null;
    }
  }, [text]);

  if (!qr) return <div className="text-sm text-neutral-500">This code is too long to show.</div>;

  return (
    <svg
      role="img"
      aria-label="QR code"
      width={size}
      height={size}
      viewBox={`0 0 ${qr.size} ${qr.size}`}
      shapeRendering="crispEdges"
      className={className}
    >
      <rect width={qr.size} height={qr.size} fill="#ffffff" />
      <path d={qr.path} fill="#000000" />
    </svg>
  );
};

/** The same QR code as a standalone SVG file, for downloads. */
export const qrSvgFile = (text: string) => {
  const qr = qrPath(text);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 ${qr.size} ${qr.size}" shape-rendering="crispEdges"><rect width="${qr.size}" height="${qr.size}" fill="#fff"/><path d="${qr.path}" fill="#000"/></svg>`;
};
