import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const BUCKET = "retreat-images";
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

/** An upload problem with a message that is safe to show to the partner. */
export class ImageUploadError extends Error {}

let localNoticeShown = false;

/**
 * Uploads one retreat photo and returns its address.
 *
 * Storage only accepts uploads from a signed-in partner. The demo account and
 * signed-out visitors have no storage access, so for them the photo is kept
 * in this browser instead: the form works and shows the picture, but it is
 * not saved online.
 */
export async function uploadRetreatImage(file: File, folder: string): Promise<string> {
  if (!ALLOWED.includes(file.type)) {
    throw new ImageUploadError(`"${file.name}" isn't a photo we can use. Choose a JPG, PNG or WebP file.`);
  }
  if (file.size > MAX_BYTES) {
    const mb = (file.size / 1024 / 1024).toFixed(1);
    throw new ImageUploadError(`"${file.name}" is ${mb} MB. Photos can be up to 10 MB.`);
  }

  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    if (!localNoticeShown) {
      localNoticeShown = true;
      toast.info("Photos are kept on this device only", {
        description: "Sign in with a partner account to save them online.",
      });
    }
    return URL.createObjectURL(file);
  }

  const extension = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${extension}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });
  if (error) {
    console.error("Photo upload failed:", error);
    const message = error.message || "";
    if (/bucket not found/i.test(message)) {
      throw new ImageUploadError("Photo storage isn't set up yet for this site. Please contact support.");
    }
    if (/row-level security|unauthorized|not authorized|jwt/i.test(message)) {
      throw new ImageUploadError("Your account isn't allowed to upload photos. Sign out, sign in again and retry.");
    }
    if (/payload too large|exceeded the maximum/i.test(message)) {
      throw new ImageUploadError(`"${file.name}" is too large to upload. Try a smaller photo.`);
    }
    throw new ImageUploadError(`Couldn't upload "${file.name}". Check your connection and try again.`);
  }

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** The message to show when an upload fails. */
export const uploadErrorMessage = (error: unknown) =>
  error instanceof ImageUploadError ? error.message : "Couldn't upload the photo. Please try again.";
