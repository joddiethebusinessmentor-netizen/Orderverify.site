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
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const fullVideoRef = useRef<HTMLVideoElement>(null);

  const handleStartFullVideo = useCallback(() => {
    setIsPlayingFull(true);
    (window as any).__isMediaVideoPlaying = true;
    window.dispatchEvent(new CustomEvent('ov-pause-audio'));
    if (onPlay) onPlay();
  }, [onPlay]);

  const handleStopFullVideo = useCallback(() => {
    setIsPlayingFull(false);
    if (fullVideoRef.current) {
      fullVideoRef.current.pause();
      fullVideoRef.current.currentTime = 0;
    }
    (window as any).__isMediaVideoPlaying = false;
    window.dispatchEvent(new CustomEvent('ov-resume-audio'));
    if (onPause) onPause();
  }, [onPause]);

  useEffect(() => {
    if (isPlayingFull && fullVideoRef.current) {
      const vid = fullVideoRef.current;
      vid.currentTime = 0;
      vid.muted = false;
      vid.volume = 1;
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, [isPlayingFull]);

  return (
    <div className="w-full flex flex-col items-center px-1">
      {/* Heading above the inline video */}
      <div className="mb-1 text-center max-w-md px-1">
        <p className="text-[#1D4ED8] font-black text-[10px] sm:text-xs uppercase tracking-tight leading-snug">
          BONYEZA HAPA ILI UJIFUNZE NAMNA YA KUTUMIA WEBSITE YETU NA NAMNA YA KUTOA PESA HAPA ORDERVERIFY
        </p>
      </div>

      {/* Inline Video Container - Plays right inside its original rounded shape */}
      <div className="relative w-full max-w-[225px] sm:max-w-[270px] aspect-video rounded-2xl overflow-hidden shadow-md border-2 border-red-600/75 bg-black">
        {!isPlayingFull ? (
          <button
            type="button"
            onClick={handleStartFullVideo}
            className="relative w-full h-full cursor-pointer group block bg-black"
            title="Gusa hapa kucheza video kwa sauti"
          >
            {/* Lightweight 72KB looping preview playing inline right inside this shape */}
            <video
              src="/muongozo_preview.mp4"
              poster="/muongozo_poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover pointer-events-none"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 pointer-events-none z-10" />

            {/* Alama ya Play ya rangi nyekundu katikati ya video */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl border-2 border-white/30 group-hover:scale-110 group-hover:bg-red-500 transition-transform duration-150">
                <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white ml-0.5" />
              </div>
            </div>
          </button>
        ) : (
          <div className="relative w-full h-full bg-black">
            <video
              ref={fullVideoRef}
              src="/Muongozo.mp4"
              poster="/muongozo_poster.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
              onPlay={() => {
                (window as any).__isMediaVideoPlaying = true;
                window.dispatchEvent(new CustomEvent('ov-pause-audio'));
                if (onPlay) onPlay();
              }}
              onPause={() => {
                (window as any).__isMediaVideoPlaying = false;
                window.dispatchEvent(new CustomEvent('ov-resume-audio'));
                if (onPause) onPause();
              }}
              onEnded={handleStopFullVideo}
            >
              <source src="/Muongozo.mp4" type="video/mp4" />
              Kivinjari chako hakikubali kucheza video hii.
            </video>

            <button
              type="button"
              onClick={handleStopFullVideo}
              className="absolute top-1.5 right-1.5 z-30 w-6 h-6 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center border border-white/25 cursor-pointer"
              aria-label="Funga video"
              title="Simamisha video"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
});
