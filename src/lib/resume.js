const DIRECT_RESUME_URL = (import.meta.env.VITE_RESUME_PUBLIC_URL || "").trim();
export const FALLBACK_RESUME_URL = "/Anand_Shukla_Resume.pdf";

export function markResumeUpdated() {
  window.dispatchEvent(new Event("resume-updated"));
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
