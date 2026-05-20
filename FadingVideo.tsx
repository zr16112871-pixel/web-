import React, { useEffect, useRef } from 'react';

interface FadingVideoProps {
  src: string;
  className?: string;
  style?: React.CSSProperties;
}

export const FadingVideo: React.FC<FadingVideoProps> = ({ src, className, style }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const fadingOutRef = useRef<boolean>(false);

  // Helper to read current opacity directly from video.style.opacity cleanly
  const getCurrentOpacity = (video: HTMLVideoElement): number => {
    const opStr = video.style.opacity;
    if (!opStr) return 0;
    const op = parseFloat(opStr);
    return isNaN(op) ? 0 : op;
  };

  const fadeTo = (target: number, duration: number) => {
    const video = videoRef.current;
    if (!video) return;

    // Each new fade resumes from wherever the last one left off
    // Each call calls cancelAnimationFrame on the previous rAF id before starting
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    const startOpacity = getCurrentOpacity(video);
    const opacityDiff = target - startOpacity;
    if (opacityDiff === 0) return;

    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const currentOpacity = startOpacity + opacityDiff * progress;
      video.style.opacity = currentOpacity.toFixed(4);

      if (progress < 1) {
        rafIdRef.current = requestAnimationFrame(animate);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Reset properties on mount or src change
    video.style.opacity = '0';
    fadingOutRef.current = false;
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    const handleLoadedData = () => {
      video.style.opacity = '0';
      video.play().catch((err) => {
        console.warn('Playback error or auto-play restriction:', err);
      });
      fadeTo(1, 500); // FADE_MS = 500
    };

    const handleTimeUpdate = () => {
      const { duration, currentTime } = video;
      if (!isNaN(duration) && duration > 0) {
        const lead = 0.55; // FADE_OUT_LEAD = 0.55s
        const remaining = duration - currentTime;

        // If not fading out yet and remaining duration is <= 0.55 seconds, trigger fade-out
        if (!fadingOutRef.current && remaining <= lead && remaining > 0) {
          fadingOutRef.current = true;
          fadeTo(0, 500);
        }
      }
    };

    const handleEnded = () => {
      // Loop is turned off. We handle loop manually on ended.
      video.style.opacity = '0';
      
      // Delay reset and replay by 100ms per prompt
      setTimeout(() => {
        if (!videoRef.current) return;
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch((err) => {
          console.warn('Replay error:', err);
        });
        fadingOutRef.current = false;
        fadeTo(1, 500);
      }, 100);
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // If already loaded
    if (video.readyState >= 3) {
      handleLoadedData();
    }

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      muted
      playsInline
      preload="auto"
      className={className}
      style={{
        ...style,
        opacity: 0, // start at opacity 0 initially
      }}
    />
  );
};
