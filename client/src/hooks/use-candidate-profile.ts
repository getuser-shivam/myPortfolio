import { useState, useEffect, useCallback } from "react";

export interface UploadedFile {
  name: string;
  size: string;
  type: string;
  uploadDate: string;
  dataUrl?: string;
}

export interface CoverLetterData {
  company: string;
  role: string;
  hiringManager: string;
  customIntro: string;
  content: string;
  uploadedFile?: UploadedFile | null;
  targetCompany?: string;
  targetRole?: string;
}

export interface CandidateProfile {
  photoUrl: string;
  avatarFrame: "cyber" | "executive" | "minimal";
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  noticePeriod: string;
  expectedSalary: string;
  workAuthorization: string;
  yearsExperience: string;
  cvFile: UploadedFile;
  coverLetter: CoverLetterData;
}

const DEFAULT_COVER_LETTER_CONTENT = `Dear Hiring Team,

I am writing to express my strong interest in joining your team as a Full-Stack & FinTech .NET Software Engineer. With 3 Years 10 Months of verified full-time engineering experience (~4 years total career tenure including internship) at Professional Computer System (P) Ltd. (PCS Capital, ISO 9001:2015), I have engineered high-throughput mutual fund platforms, enterprise ASP.NET Core 8 Clean Architecture APIs, and reactive web applications.

During my tenure at PCS Capital, I:
• Engineered RESTful API endpoints across 9 domain modules using ASP.NET Core (.NET 8), CQRS (MediatR), Dapper, and Entity Framework Core with Hangfire background jobs.
• Developed reactive client and back-office portals in Next.js, React 18, and TypeScript for investor KYC, real-time transaction reconciliation, and financial statement generation.
• Architected the Payment-API library (.NET 4.8 / Core) integrating secure multi-rail regional payment gateways (ConnectIPS, Khalti, eSewa) for instant unit purchases and SIP collections.
• Built automated CI/CD deployment tooling in Python and Docker containerization, maintaining zero data loss across millions of IPO and mutual fund records.

I am eager to bring my deep .NET 8 architecture, scalable database optimization, and FinTech domain knowledge to your engineering team. Thank you for your time and consideration.

Sincerely,
Shivam Singh
Software Engineer (.NET Core & FinTech)
getuser.shivam@gmail.com | +977 9827611505`;

export const DEFAULT_CANDIDATE_PROFILE: CandidateProfile = {
  photoUrl: "/shivam-photo.jpg",
  avatarFrame: "cyber",
  name: "Shivam Singh",
  title: "Full-Stack & FinTech .NET Software Engineer",
  subtitle: "3 Years 10 Months verified full-time production tenure (~4 Years total career tenure including internship) engineering high-throughput ASP.NET Core 8 Clean Architecture APIs, Capital Market Systems (Unit Purchase, SIP, DRIP), Regional Payment Gateways, and Reactive Web Applications.",
  email: "getuser.shivam@gmail.com",
  phone: "+977 9827611505",
  location: "Lalitpur / Kathmandu, Nepal",
  linkedin: "https://www.linkedin.com/in/getuser-shivam?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  github: "https://github.com/getuser-shivam",
  portfolioUrl: "https://shivam.my",
  noticePeriod: "Immediate (0 Days / Completed Handover)",
  expectedSalary: "Competitive / Market Standard",
  workAuthorization: "Nepal Citizen • Open to Remote & Global Work Authorization",
  yearsExperience: "3 Years 10 Months Full-Time (~4 Yrs Total Verified Tenure)",
  cvFile: {
    name: "Shivam_Singh_DotNet_FinTech_Resume_2026.pdf",
    size: "148 KB",
    type: "application/pdf",
    uploadDate: "Verified Official ATS CV",
  },
  coverLetter: {
    company: "Target FinTech / Tech Leader",
    role: "Full-Stack .NET & FinTech Engineer",
    hiringManager: "Hiring Team",
    customIntro: "",
    content: DEFAULT_COVER_LETTER_CONTENT,
    uploadedFile: null,
  },
};

const STORAGE_KEY = "shivam_candidate_profile_v2";
const CUSTOM_PHOTO_KEY = "shivam_custom_photo_v2";
const PROFILE_UPDATE_EVENT = "shivam_candidate_profile_updated";

function sanitizeCandidateProfile(data: any): CandidateProfile {
  if (!data) return DEFAULT_CANDIDATE_PROFILE;
  const sanitized = { ...data };
  
  // Ensure the primary email is always the new one if it matches any legacy variants or is missing
  const legacyEmails = ["theshivamsingh@gmail.com", "getuser.shivam200@gmail.com"];
  if (!sanitized.email || legacyEmails.includes(sanitized.email)) {
    sanitized.email = "getuser.shivam@gmail.com";
  }

  // Also clean up cover letter content if it contains legacy emails
  if (sanitized.coverLetter?.content) {
    let content = sanitized.coverLetter.content;
    legacyEmails.forEach(oldEmail => {
      const escaped = oldEmail.replace(/\./g, "\\.");
      const regex = new RegExp(escaped, "g");
      content = content.replace(regex, "getuser.shivam@gmail.com");
    });
    sanitized.coverLetter = {
      ...sanitized.coverLetter,
      content: content,
    };
  }
  
  // Ensure website URL is also consistent
  if (!sanitized.portfolioUrl || sanitized.portfolioUrl.includes("shivam.dev") || sanitized.portfolioUrl.includes("shivam.me")) {
    sanitized.portfolioUrl = "https://shivam.my";
  }

  return sanitized;
}

export function useCandidateProfile() {
  const [profile, setProfileState] = useState<CandidateProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const customPhoto = localStorage.getItem(CUSTOM_PHOTO_KEY);
      if (saved) {
        const parsed = sanitizeCandidateProfile(JSON.parse(saved));
        if (customPhoto && !parsed.photoUrl) {
          parsed.photoUrl = customPhoto;
        }
        return { ...DEFAULT_CANDIDATE_PROFILE, ...parsed };
      }
      if (customPhoto) {
        return { ...DEFAULT_CANDIDATE_PROFILE, photoUrl: customPhoto };
      }
    } catch (_e) {}
    return DEFAULT_CANDIDATE_PROFILE;
  });

  // Fetch initial profile from backend if available and sync securely
  useEffect(() => {
    let isMounted = true;
    fetch("/api/candidate-profile")
      .then((res) => {
        if (res.ok) return res.json();
        return null;
      })
      .then((data) => {
        if (!data || !isMounted) return;

        setProfileState((prev) => {
          let merged: CandidateProfile;

          if (data.hasCustomProfile) {
            // Server has verified custom changes
            const { hasCustomProfile, ...serverData } = data;
            const sanitizedServer = sanitizeCandidateProfile(serverData);
            merged = { ...prev, ...sanitizedServer };
          } else {
            // Server only has defaults. If client has custom photo / profile in local state, preserve it and sync to server!
            const customPhoto = localStorage.getItem(CUSTOM_PHOTO_KEY);
            const isLocalCustom = (customPhoto && customPhoto !== DEFAULT_CANDIDATE_PROFILE.photoUrl) || 
                                  (prev.photoUrl && prev.photoUrl !== DEFAULT_CANDIDATE_PROFILE.photoUrl);

            if (isLocalCustom) {
              merged = { ...prev };
              // Sync local custom profile up to server so server DB saves it permanently
              setTimeout(() => {
                fetch("/api/candidate-profile", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(merged),
                }).catch(() => {});
              }, 0);
            } else {
              merged = { ...prev, ...data };
            }
          }

          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
            if (merged.photoUrl && merged.photoUrl !== DEFAULT_CANDIDATE_PROFILE.photoUrl) {
              localStorage.setItem(CUSTOM_PHOTO_KEY, merged.photoUrl);
            }
          } catch (_e) {}

          return merged;
        });
      })
      .catch(() => {});

    // Listen for custom profile update events across tabs / components
    const handleCustomUpdate = () => {
      try {
        const updated = localStorage.getItem(STORAGE_KEY);
        const customPhoto = localStorage.getItem(CUSTOM_PHOTO_KEY);
        if (updated) {
          const parsed = JSON.parse(updated);
          if (customPhoto && (!parsed.photoUrl || parsed.photoUrl === DEFAULT_CANDIDATE_PROFILE.photoUrl)) {
            parsed.photoUrl = customPhoto;
          }
          setProfileState((current) => {
            if (JSON.stringify(current) === JSON.stringify(parsed)) {
              return current;
            }
            return parsed;
          });
        }
      } catch (_e) {}
    };

    window.addEventListener(PROFILE_UPDATE_EVENT, handleCustomUpdate);
    window.addEventListener("storage", handleCustomUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener(PROFILE_UPDATE_EVENT, handleCustomUpdate);
      window.removeEventListener("storage", handleCustomUpdate);
    };
  }, []);

  const updateProfile = useCallback((updates: Partial<CandidateProfile>) => {
    setProfileState((prev) => {
      const newProfile = { ...prev, ...updates };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
        if (newProfile.photoUrl && newProfile.photoUrl !== DEFAULT_CANDIDATE_PROFILE.photoUrl) {
          localStorage.setItem(CUSTOM_PHOTO_KEY, newProfile.photoUrl);
        }
      } catch (_e) {}

      // Defer event dispatch and fetch to next tick to avoid updating other components during render
      setTimeout(() => {
        try {
          window.dispatchEvent(new Event(PROFILE_UPDATE_EVENT));
        } catch (_e) {}

        fetch("/api/candidate-profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newProfile),
        }).catch(() => {});
      }, 0);

      return newProfile;
    });
  }, []);

  const resetProfile = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_CANDIDATE_PROFILE));
      localStorage.removeItem(CUSTOM_PHOTO_KEY);
    } catch (_e) {}
    setProfileState(DEFAULT_CANDIDATE_PROFILE);

    setTimeout(() => {
      try {
        window.dispatchEvent(new Event(PROFILE_UPDATE_EVENT));
      } catch (_e) {}

      fetch("/api/candidate-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(DEFAULT_CANDIDATE_PROFILE),
      }).catch(() => {});
    }, 0);
  }, []);

  return {
    profile,
    updateProfile,
    resetProfile,
  };
}
