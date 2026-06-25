import { useState, useEffect } from "react";

const TimerWidget = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [expired, setExpired] = useState(false);

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  const updateTime = (nextTotal) => {
    const safeTotal = Math.max(0, nextTotal);
    setHours(Math.floor(safeTotal / 3600));
    setMinutes(Math.floor((safeTotal % 3600) / 60));
    setSeconds(safeTotal % 60);
  };

  const clampInput = (value, max) => Math.min(max, Math.max(0, Number(value) || 0));

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        if (totalSeconds <= 1) {
          updateTime(0);
          setRunning(false);
          setExpired(true);
          return;
        }

        updateTime(totalSeconds - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running, totalSeconds]);

  const display = [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");

  return (
    <article className="timer-card">
      <div className="timer-ring">
        <span>{display}</span>
      </div>

      <div className="timer-controls">
        <label>
          <span>Hours</span>
          <input
            type="number"
            min="0"
            max="23"
            value={hours}
            onChange={(e) => {
              setExpired(false);
              setHours(clampInput(e.target.value, 23));
            }}
          />
        </label>

        <label>
          <span>Minutes</span>
          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => {
              setExpired(false);
              setMinutes(clampInput(e.target.value, 59));
            }}
          />
        </label>

        <label>
          <span>Seconds</span>
          <input
            type="number"
            min="0"
            max="59"
            value={seconds}
            onChange={(e) => {
              setExpired(false);
              setSeconds(clampInput(e.target.value, 59));
            }}
          />
        </label>

        <button
          onClick={() => {
            setExpired(false);
            setRunning((current) => !current);
          }}
          disabled={totalSeconds === 0}
        >
          {running ? "Pause" : "Start"}
        </button>

        <button
          type="button"
          className="reset-timer"
          onClick={() => {
            setRunning(false);
            setExpired(false);
            setHours(0);
            setMinutes(5);
            setSeconds(0);
          }}
        >
          Reset
        </button>

        {expired && <p>Time is up.</p>}
      </div>
    </article>
  );
};

export default TimerWidget;
