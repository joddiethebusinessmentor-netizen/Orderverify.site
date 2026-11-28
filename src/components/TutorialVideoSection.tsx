import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, X } from 'lucide-react';

interface TutorialVideoSectionProps {
  whatsappUrl?: string;
  onPlay?: () => void;
  onPause?: () => void;
}

export const TutorialVideoSection = React.memo(function TutorialVideoSection({
  onPlay,
  onPause
}: TutorialVideoSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const largeVideoRef = useRef<HTMLVideoElement>(null);

  // Open fullscreen video and load/play on demand (0MB fetched until user taps)
  const handleOpenVideo = useCallback(() => {
    setIsOpen(true);

    (window as any).__isMediaVideoPlaying = true;
    window.dispatchEvent(new CustomEvent('ov-pause-audio'));
    if (onPlay) onPlay();

    document.body.style.overflow = 'hidden';
  }, [onPlay]);

  const handleCloseVideo = useCallback(() => {
    setIsOpen(false);

    if (largeVideoRef.current) {
      largeVideoRef.current.pause();
      largeVideoRef.current.currentTime = 0;
    }

    document.body.style.overflow = '';

    (window as any).__isMediaVideoPlaying = false;
    window.dispatchEvent(new CustomEvent('ov-resume-audio'));
    if (onPause) onPause();
  }, [onPause]);

  // Autoplay when fullscreen player mounts
  useEffect(() => {
    if (isOpen && largeVideoRef.current) {
      const vid = largeVideoRef.current;
      vid.currentTime = 0;
      vid.muted = false;
      vid.volume = 1;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [isOpen]);

  // Handle Escape key to close on desktop
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseVideo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleCloseVideo]);

  return (
    <div className="w-full flex flex-col items-center px-2 py-1">
      {/* Heading above the small preview */}
      <div className="mb-2 text-center max-w-md px-2">
        <p className="text-[#1D4ED8] font-black text-[12px] sm:text-sm uppercase tracking-tight leading-snug">
          BONYEZA HAPA ILI UJIFUNZE NAMNA YA KUTUMIA WEBSITE YETU NA NAMNA YA KUTOA PESA HAPA ORDERVERIFY
        </p>
      </div>

      {/* 1. SEHEMU YA KWANZA: Lightweight Poster Thumbnail (Instant Load on All Phones) */}
      <button
        type="button"
        onClick={handleOpenVideo}
        className="relative w-full max-w-[260px] sm:max-w-[300px] aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-lg border-2 border-red-600/70 hover:border-red-500 active:scale-95 transition-transform duration-150 group bg-slate-900 block"
        title="Gusa hapa kucheza video"
      >
        <img
          src="/muongozo_poster.jpg"
          alt="Video ya Maonyesho ya OrderVerify"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none z-10" />

        {/* Alama ya Play ya rangi nyekundu katikati ya video */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl border-2 border-white/25 group-hover:scale-110 group-hover:bg-red-500 transition-transform duration-150">
            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white ml-0.5" />
          </div>
        </div>
      </button>

      {/* 2. SEHEMU YA PILI: Dirisha Kubwa la Video (Mounts ONLY when opened) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[999999] bg-black/95 flex flex-col items-center justify-between p-3 sm:p-5 select-none"
          onClick={handleCloseVideo}
        >
          {/* Top Header Bar */}
          <div
            className="w-full max-w-md z-30 flex justify-between items-center py-1 px-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
              <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-white">
                ORDERVERIFY.SITE
              </span>
            </div>

            <button
              type="button"
              onClick={handleCloseVideo}
              className="p-2 sm:p-2.5 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/35 text-white transition-colors flex items-center justify-center cursor-pointer border border-white/20 shadow-lg"
              aria-label="Funga video"
              title="Funga video (Esc)"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Video Player Container - TikTok Vertical Format 9:16 */}
          <div
            className="w-full flex-1 flex items-center justify-center my-auto min-h-0 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-[420px] aspect-[9/16] max-h-[76vh] sm:max-h-[82vh] bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-800 flex items-center justify-center relative">
              <video
                ref={largeVideoRef}
                src="/Muongozo.mp4"
                poster="/muongozo_poster.jpg"
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
                onEnded={handleCloseVideo}
              >
                <source src="/Muongozo.mp4" type="video/mp4" />
                Kivinjari chako hakikubali kucheza video hii.
              </video>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            className="w-full max-w-md pt-2 pb-1 flex justify-center z-30"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseVideo}
              className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white rounded-full text-xs font-bold tracking-wider uppercase border border-slate-700 transition-colors flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer"
            >
              <X className="w-4 h-4 text-red-500" />
              <span>Funga Video & Rudi Kwenye Tovuti</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
});
