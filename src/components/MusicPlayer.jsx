import { useRef, useState } from "react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music.mp3" loop />
      <button
        type="button"
        onClick={toggleMusic}
        className="fixed bottom-4 right-4 z-[999] rounded-full bg-customBlue px-4 py-3 text-white shadow-lg"
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? "Pause Music" : "Play Music"}
      </button>
    </>
  );
}

export default MusicPlayer;
