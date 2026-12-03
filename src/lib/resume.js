const DIRECT_RESUME_URL = (import.meta.env.VITE_RESUME_PUBLIC_URL || "").trim();
export const FALLBACK_RESUME_URL = "/Anand_Shukla_Resume.pdf";

export function markResumeUpdated() {
  window.dispatchEvent(new Event("resume-updated"));
}

export function openResumeModal() {
  window.dispatchEvent(new Event("open-resume-modal"));
}

export function getPublicResumeUrl() {
  if (!DIRECT_RESUME_URL || DIRECT_RESUME_URL.includes("drive.google.com")) {
    return FALLBACK_RESUME_URL;
  }
  return DIRECT_RESUME_URL;
}

export async function resolvePublicResumeUrl() {
  return getPublicResumeUrl();
}

export async function downloadResumePdf(url = getPublicResumeUrl()) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    const contentType = res.headers.get("content-type") || "";
    if (!res.ok || !contentType.toLowerCase().includes("pdf")) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = "Anand_Shukla_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}
