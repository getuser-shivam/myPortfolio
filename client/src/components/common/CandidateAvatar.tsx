/**
 * @file CandidateAvatar.tsx
 * @description Candidate Avatar and Identity Frame Component.
 * Supports multiple size scales, active status indicators, fallback initials,
 * and 1-click modal expansion via CandidatePhotoModal.
 */

import React, { useState, useEffect } from "react";
import CandidatePhotoModal from "../modals/CandidatePhotoModal";
import defaultShivamPhoto from "@/assets/shivam-photo.jpg";

interface CandidateAvatarProps {
  src?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  showStatusDot?: boolean;
  statusColor?: string;
  clickable?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  title?: string;
}

const sizeClasses = {
  xs: "w-7 h-7 text-[10px]",
  sm: "w-9 h-9 sm:w-10 sm:h-10 text-xs",
  md: "w-11 h-11 sm:w-12 sm:h-12 text-sm",
  lg: "w-16 h-16 text-base",
  xl: "w-24 h-24 sm:w-28 sm:h-28 text-xl font-bold",
};

const dotSizes = {
  xs: "w-2 h-2 -bottom-0.5 -right-0.5 border-[1.5px]",
  sm: "w-2.5 h-2.5 bottom-0 right-0 border-2",
  md: "w-3 h-3 bottom-0 right-0 border-2",
  lg: "w-3.5 h-3.5 bottom-0.5 right-0.5 border-2",
  xl: "w-4 h-4 bottom-1 right-1 border-2",
};

export default function CandidateAvatar({
  src,
  name = "Shivam Singh",
  size = "sm",
  className = "",
  showStatusDot = true,
  statusColor = "bg-emerald-400",
  clickable = true,
  onClick,
  title = "Click to view photo & verified profile",
}: CandidateAvatarProps) {
  const activeSrc = src || defaultShivamPhoto;
  const [currentSrc, setCurrentSrc] = useState<string>(activeSrc);
  const [imageLoaded, setImageLoaded] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Synchronize when src prop changes
  useEffect(() => {
    const resolved = src || defaultShivamPhoto;
    setCurrentSrc(resolved);
    setHasError(false);
    setImageLoaded(true);
  }, [src]);

  const handleImageError = () => {
    if (currentSrc !== defaultShivamPhoto) {
      // Gracefully fall back to bundled high-res photo asset
      setCurrentSrc(defaultShivamPhoto);
      setHasError(false);
      setImageLoaded(true);
    } else {
      setHasError(true);
      setImageLoaded(false);
    }
  };

  // Compute initials
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "SS";

  const sizeClass = sizeClasses[size] || sizeClasses.sm;
  const dotSizeClass = dotSizes[size] || dotSizes.sm;

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(e);
      return;
    }
    if (clickable) {
      e.stopPropagation();
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <div
        className={`relative shrink-0 select-none rounded-full ${sizeClass} ${
          clickable ? "cursor-pointer group" : ""
        } ${className}`}
        onClick={clickable || onClick ? handleClick : undefined}
        title={clickable ? title : undefined}
        role={clickable ? "button" : undefined}
        tabIndex={clickable ? 0 : undefined}
        onKeyDown={(e) => {
          if (clickable && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            setIsModalOpen(true);
          }
        }}
      >
        <div
          className={`w-full h-full rounded-full overflow-hidden border border-cyan-500/40 bg-zinc-900 shadow-md flex items-center justify-center relative transition-all duration-200 ${
            clickable ? "group-hover:border-cyan-400 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] group-active:scale-95" : ""
          }`}
        >
          {/* Monogram Fallback if image fails completely */}
          {hasError && (
            <div
              className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cyan-950 via-zinc-900 to-zinc-950 text-cyan-300 font-bold tracking-wider font-mono"
              aria-hidden="true"
            >
              <span>{initials}</span>
            </div>
          )}

          {/* High-Fidelity Candidate Photo with Core Web Vitals optimization */}
          {!hasError && currentSrc && (
            <img
              src={currentSrc}
              alt={name}
              width={size === "xl" ? 112 : size === "lg" ? 64 : size === "md" ? 48 : 40}
              height={size === "xl" ? 112 : size === "lg" ? 64 : size === "md" ? 48 : 40}
              loading={size === "xl" || size === "lg" ? "eager" : "lazy"}
              decoding="async"
              className={`w-full h-full object-cover object-center transition-opacity duration-200 ${
                imageLoaded ? "opacity-100" : "opacity-90"
              }`}
              referrerPolicy="no-referrer"
              onError={handleImageError}
              onLoad={() => setImageLoaded(true)}
            />
          )}
        </div>

        {showStatusDot && (
          <span
            className={`absolute rounded-full ${statusColor} border-zinc-950 shadow-sm ${dotSizeClass} ${
              clickable ? "group-hover:scale-110 transition-transform" : ""
            }`}
            title="Online & Available for Full-Time Opportunities"
          />
        )}
      </div>

      {/* Profile & Photo Lightbox Modal */}
      {clickable && (
        <CandidatePhotoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          customSrc={currentSrc}
          customName={name}
        />
      )}
    </>
  );
}
