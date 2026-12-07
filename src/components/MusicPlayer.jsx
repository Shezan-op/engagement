import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function MusicPlayer({ shouldStartSignal }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const { audio } = EVENT_CONFIG;

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = audio.defaultVolume ?? 0.4;
  }, [audio.defaultVolume]);

  useEffect(() => {
    if (!shouldStartSignal || hasError) return;
    const el = audioRef.current;
    if (!el) return;

    const tryPlay = async () => {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };
    tryPlay();
  }, [shouldStartSignal, hasError]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || hasError) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
      }
    }
  };

  const toggleMute = () => {
    const el = audioRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <aside className="music-player-dock" aria-label="Background nasheed player">
      <audio
        ref={audioRef}
        src={audio.src}
        loop
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      <button
        type="button"
        className="music-btn"
        onClick={togglePlay}
        disabled={hasError}
        aria-label={isPlaying ? 'Pause background nasheed' : 'Play background nasheed'}
        title={hasError ? 'Audio file unavailable' : isPlaying ? 'Pause audio' : 'Play audio'}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
      </button>

      <div className="music-meta">
        <span
          className="music-title"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Music size={12} />
          {audio.title}
        </span>
        <span className="music-status">
          {hasError
            ? 'Optional audio unavailable'
            : isPlaying
              ? isMuted
                ? 'Muted'
                : 'Playing softly'
              : 'Paused (Optional)'}
        </span>
      </div>

      <div className={`eq-bars ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
        <span className="eq-bar" />
        <span className="eq-bar" />
        <span className="eq-bar" />
      </div>

      <button
        type="button"
        className="music-mute-btn"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </aside>
  );
}
import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

export default function MusicPlayer({ shouldStartSignal }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const { audio } = EVENT_CONFIG;

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = audio.defaultVolume ?? 0.4;
  }, [audio.defaultVolume]);

  useEffect(() => {
    if (!shouldStartSignal || hasError) return;
    const el = audioRef.current;
    if (!el) return;

    const tryPlay = async () => {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };
    tryPlay();
  }, [shouldStartSignal, hasError]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || hasError) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
      }
    }
  };

  const toggleMute = () => {
    const el = audioRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <aside className="music-player-dock" aria-label="Background nasheed player">
      <audio
        ref={audioRef}
        src={audio.src}
        loop
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      <button
        type="button"
        className="music-btn"
        onClick={togglePlay}
        disabled={hasError}
        aria-label={isPlaying ? 'Pause background nasheed' : 'Play background nasheed'}
        title={hasError ? 'Audio file unavailable' : isPlaying ? 'Pause audio' : 'Play audio'}
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} style={{ marginLeft: '2px' }} />}
      </button>

      <div className="music-meta">
        <span
          className="music-title"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <Music size={12} />
          {audio.title}
        </span>
        <span className="music-status">
          {hasError
            ? 'Optional audio unavailable'
            : isPlaying
              ? isMuted
                ? 'Muted'
                : 'Playing softly'
              : 'Paused (Optional)'}
        </span>
      </div>

      <div className={`eq-bars ${isPlaying && !isMuted ? 'is-playing' : ''}`} aria-hidden="true">
        <span className="eq-bar" />
        <span className="eq-bar" />
        <span className="eq-bar" />
      </div>

      <button
        type="button"
        className="music-mute-btn"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </aside>
  );
}

