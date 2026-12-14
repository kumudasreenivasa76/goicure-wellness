// Keeps one file per key in the browser's own storage (IndexedDB), so an
// uploaded brochure is still there after the page is reloaded on this device.

export interface LocalFile {
  name: string;
  type: string;
  size: number;
  blob: Blob;
  savedAt: string;
}

const DB = "goiretreat-files";
const STORE = "files";

const open = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const run = async <T,>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>) => {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = work(db.transaction(STORE, mode).objectStore(STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
};

export const saveLocalFile = async (key: string, file: File): Promise<LocalFile> => {
  const record: LocalFile = { name: file.name, type: file.type, size: file.size, blob: file, savedAt: new Date().toISOString() };
  await run("readwrite", (store) => store.put(record, key));
  return record;
};

export const loadLocalFile = async (key: string): Promise<LocalFile | null> => {
  try {
    return ((await run("readonly", (store) => store.get(key))) as LocalFile | undefined) ?? null;
  } catch {
    return null;
  }
};

export const removeLocalFile = async (key: string) => {
  try {
    await run("readwrite", (store) => store.delete(key));
  } catch {
    // Nothing stored, or storage is blocked.
  }
};

export const fileSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

/** Shrinks a photo so it is small enough to keep in the browser. Returns a JPEG data address. */
export const shrinkImage = (file: File, maxSide = 1400, quality = 0.82) =>
  new Promise<string>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext("2d");
      URL.revokeObjectURL(url);
      if (!context) return reject(new Error("no canvas"));
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("not an image"));
    };
    image.src = url;
  });
