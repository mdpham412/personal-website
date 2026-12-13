'use client';

import { useEffect, useRef } from 'react';

export default function PronounceName({ name, src }) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.preload = 'auto';
    audio.load();
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  function play() {
    if (!audioRef.current) {
      audioRef.current = new Audio(src);
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  }

  return (
    <button
      type="button"
      className="pronounce-name"
      onClick={play}
      aria-label={`Hear pronunciation of ${name}`}
    >
      {name}
      <span className="pronounce-tip" role="tooltip">
        click to hear pronunciation
      </span>
    </button>
  );
}
