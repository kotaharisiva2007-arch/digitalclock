
import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const startTime = useRef(0);
  const savedTime = useRef(0);

  // Update stopwatch while running
  useEffect(() => {
    let timer;

    if (isRunning) {
      timer = setInterval(() => {
        setTime(savedTime.current + Date.now() - startTime.current);
      }, 10);
    }

    return () => clearInterval(timer);
  }, [isRunning]);

  // Start or resume
  const handleStart = () => {
    if (!isRunning) {
      startTime.current = Date.now();
      setIsRunning(true);
    }
  };

  // Pause stopwatch
  const handlePause = () => {
    if (isRunning) {
      const currentTime =
        savedTime.current + Date.now() - startTime.current;

      savedTime.current = currentTime;
      setTime(currentTime);
      setIsRunning(false);
    }
  };

  // Stop and reset
  const handleStop = () => {
    setIsRunning(false);
    setTime(0);
    savedTime.current = 0;
    startTime.current = 0;
  };

  // Convert milliseconds into HH:MM:SS:CS
  const formatTime = (milliseconds) => {
    const centiseconds = Math.floor(milliseconds / 10) % 100;
    const seconds = Math.floor(milliseconds / 1000) % 60;
    const minutes = Math.floor(milliseconds / 60000) % 60;
    const hours = Math.floor(milliseconds / 3600000);

    return (
      String(hours).padStart(2, "0") + ":" +
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0") + ":" +
      String(centiseconds).padStart(2, "0")
    );
  };

  return (
    <div className="container">
      <div className="stopwatch">
        <h1>Digital Stopwatch</h1>

        <div className="display">
          {formatTime(time)}
        </div>

        <div className="buttons">
          <button onClick={handleStart} disabled={isRunning}>
            Start
          </button>

          <button onClick={handlePause} disabled={!isRunning}>
            Pause
          </button>

          <button onClick={handleStop}>
            Stop
          </button>
        </div>

        <p className="status">
          Status: {isRunning ? "Running" : time > 0 ? "Paused" : "Stopped"}
        </p>
      </div>
    </div>
  );
}

export default App;
