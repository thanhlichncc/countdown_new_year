import { useRef, useState, useEffect, useCallback } from "react";
import { Fireworks } from "@fireworks-js/react";
import "./App.css";
import happyNewYearMusic from "./assets/happy_new_year.mp3";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const fireworksRef = useRef(null);
  const audioRef = useRef(null);
  const now = new Date();
  const currentYear = now.getFullYear();
  const newYear = currentYear + 1;
  const formatTime = (num) => String(num).padStart(2, "0");
  const isNewYear =
    timeLeft.days === 0 &&
    timeLeft.hours === 0 &&
    timeLeft.minutes === 0 &&
    timeLeft.seconds === 0;

  const calculateTimeLeft = useCallback(() => {
    const targetDate = new Date(newYear, 0, 1, 0, 0, 0, 0);
    const difference = targetDate - now;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    } else {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    }
  }, []);

  const toggleMusic = (e) => {
    e.stopPropagation();

    if (audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .catch((err) => console.error("Error toggle play music:", err));
      setIsPlaying(true);
    } else if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handlePlayMusic = useCallback(() => {
    audioRef.current
      .play()
      .catch((err) => console.error("Error playing music:", err));
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  useEffect(() => {
    if (audioRef.current && !isPlaying) {
      window.addEventListener("click", handlePlayMusic, { once: true });
      window.addEventListener("touchstart", handlePlayMusic, { once: true });
    }

    return () => {
      window.removeEventListener("click", handlePlayMusic);
      window.removeEventListener("touchstart", handlePlayMusic);
    };
  }, [isPlaying, handlePlayMusic]);

  return (
    <div className="container">
      <audio
        ref={audioRef}
        src={happyNewYearMusic}
        loop
        autoPlay
      />

      <button className="music-control" onClick={toggleMusic}>
        {isPlaying ? "🔇" : "🎵"}
      </button>

      {isNewYear && (
        <div className="fireworks-area">
          <Fireworks
            ref={fireworksRef}
            options={{
              opacity: 0.7,
              particles: 200,
              explosion: 7,
              intensity: 70,
            }}
          />
        </div>
      )}

      <div className="content">
        {!isNewYear && (
          <>
            <h1 className="title">
              Countdown to {newYear}!
              <div className="animate-color">
                <div className="animate-color__item"></div>
                <div className="animate-color__item"></div>
                <div className="animate-color__item"></div>
                <div className="animate-color__item"></div>
              </div>
            </h1>
            <div className="countdown-timer">
              <div className="timer-item">
                <span>{timeLeft.days}</span>
              </div>
              <div className="timer-item">
                <span>:</span>
              </div>
              <div className="timer-item">
                <span>{formatTime(timeLeft.hours)}</span>
              </div>
              <div className="timer-item">
                <span>:</span>
              </div>
              <div className="timer-item">
                <span>{formatTime(timeLeft.minutes)}</span>
              </div>
              <div className="timer-item">
                <span>:</span>
              </div>
              <div className="timer-item">
                <span>{formatTime(timeLeft.seconds)}</span>
              </div>
            </div>
          </>
        )}

        {isNewYear && (
          <h1 className="title">
            Happy New Year!
            <br />
            NCC Lover...
            <div className="animate-color">
              <div className="animate-color__item"></div>
              <div className="animate-color__item"></div>
              <div className="animate-color__item"></div>
              <div className="animate-color__item"></div>
            </div>
          </h1>
        )}
      </div>
    </div>
  );
}

export default App;
