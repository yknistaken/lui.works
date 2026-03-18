import { getSupabaseClient } from "@/lib/supabase";

type UploadedFile = {
  fileName: string;
  publicUrl: string;
  mediaType: "image" | "video" | "document" | "other";
};

function sanitizeFileName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-");
}

export function getMediaTypeFromFile(file: File) {
  if (file.type.startsWith("image/")) {
    return "image";
  }

  if (file.type.startsWith("video/")) {
    return "video";
  }

  if (
    file.type.includes("pdf") ||
    file.type.includes("document") ||
    file.type.includes("sheet") ||
    file.type.includes("presentation")
  ) {
    return "document";
  }

  return "other";
}

export async function uploadFile(file: File): Promise<UploadedFile> {
  const client = getSupabaseClient();

  if (!client) {
    const publicUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
      reader.onerror = () => reject(new Error("Dosya okunamadı."));
      reader.readAsDataURL(file);
    });

    return {
      fileName: file.name,
      publicUrl,
      mediaType: getMediaTypeFromFile(file),
    };
  }

  const safeFileName = sanitizeFileName(file.name);
  const uniquePath = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeFileName}`;
  const { error } = await client.storage.from("media").upload(uniquePath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    throw error;
  }

  const {
    data: { publicUrl },
  } = client.storage.from("media").getPublicUrl(uniquePath);

  return {
    fileName: file.name,
    publicUrl,
    mediaType: getMediaTypeFromFile(file),
  };
}
