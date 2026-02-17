
import React, { useRef, useEffect, useState } from 'react';
import { GENTLE_TRACKS, Icons } from '../constants';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: (state: boolean) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = GENTLE_TRACKS[currentTrackIndex];

  // Robustly handle source changes and playback states
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
      } catch (e) {
        console.log('Playback interaction required or blocked');
        onToggle(false);
      }
    };

    if (isPlaying) {
      // When currentTrackIndex changes, the 'src' attribute updates.
      // We should explicitly call play() to ensure it doesn't stay paused.
      playAudio();
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % GENTLE_TRACKS.length);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="flex items-center gap-3 bg-zinc-900/40 hover:bg-zinc-900/60 border border-zinc-800 px-3 py-1.5 rounded-full transition-all group">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
        preload="auto"
      />
      
      <div className={`text-[10px] font-bold text-zinc-500 uppercase tracking-widest hidden lg:block transition-colors ${isPlaying ? 'text-amber-500' : ''}`}>
        {isPlaying ? `Playing: ${currentTrack.title}` : 'BGM'}
      </div>

      <button 
        onClick={() => onToggle(!isPlaying)}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
          isPlaying 
          ? 'bg-amber-600/20 text-amber-500 border border-amber-500/30' 
          : 'bg-zinc-800 text-zinc-500 hover:text-zinc-300'
        }`}
        title={isPlaying ? "Pause Music" : "Play Gentle BGM"}
      >
        {isPlaying ? (
           <div className="flex items-end gap-0.5 h-3">
             <div className="w-0.5 bg-amber-500 animate-pulse-height" style={{ animationDelay: '0s' }}></div>
             <div className="w-0.5 bg-amber-500 animate-pulse-height" style={{ animationDelay: '0.2s' }}></div>
             <div className="w-0.5 bg-amber-500 animate-pulse-height" style={{ animationDelay: '0.4s' }}></div>
           </div>
        ) : (
          <Icons.Music />
        )}
      </button>

      {isPlaying && (
        <button 
          onClick={nextTrack}
          className="text-zinc-500 hover:text-amber-500 transition-colors p-1"
          title="Next Track"
        >
          <Icons.SkipForward />
        </button>
      )}

      <style>{`
        @keyframes pulse-height {
          0%, 100% { height: 4px; }
          50% { height: 12px; }
        }
        .animate-pulse-height {
          animation: pulse-height 0.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MusicPlayer;
