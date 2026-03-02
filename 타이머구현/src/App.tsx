import { useEffect, useRef, useState } from 'react';

type TimerStatus = 'Idle' | 'Running' | 'Paused';

const GOAL_DEFAULT_SECONDS = 90;

function App() {
  const [status, setStatus] = useState<TimerStatus>('Idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [goalInput, setGoalInput] = useState(String(GOAL_DEFAULT_SECONDS));
  const [goalReached, setGoalReached] = useState(false);

  const rafRef = useRef<number | null>(null);
  const lastStartTimeRef = useRef<number | null>(null);
  const accumulatedBeforeStartRef = useRef(0);

  const goalSeconds = Number.parseInt(goalInput, 10);
  const normalizedGoalSeconds = Number.isNaN(goalSeconds) || goalSeconds < 0 ? 0 : goalSeconds;

  useEffect(() => {
    if (status !== 'Running') {
      return;
    }

    const update = () => {
      if (lastStartTimeRef.current !== null) {
        const now = performance.now();
        const currentElapsed = accumulatedBeforeStartRef.current + (now - lastStartTimeRef.current);
        setElapsedMs(currentElapsed);
      }
      rafRef.current = requestAnimationFrame(update);
    };

    rafRef.current = requestAnimationFrame(update);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [status]);

  useEffect(() => {
    if (goalReached || normalizedGoalSeconds <= 0) {
      return;
    }

    if (elapsedMs >= normalizedGoalSeconds * 1000) {
      setGoalReached(true);
    }
  }, [elapsedMs, normalizedGoalSeconds, goalReached]);

  const handleStart = () => {
    if (status === 'Running') {
      return;
    }

    lastStartTimeRef.current = performance.now();
    setStatus('Running');
  };

  const handlePause = () => {
    if (status !== 'Running' || lastStartTimeRef.current === null) {
      return;
    }

    const now = performance.now();
    accumulatedBeforeStartRef.current += now - lastStartTimeRef.current;
    setElapsedMs(accumulatedBeforeStartRef.current);
    lastStartTimeRef.current = null;
    setStatus('Paused');
  };

  const handleReset = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    lastStartTimeRef.current = null;
    accumulatedBeforeStartRef.current = 0;
    setElapsedMs(0);
    setGoalReached(false);
    setStatus('Idle');
  };

  const elapsedSeconds = Math.floor(elapsedMs / 1000);

  return (
    <main className="container">
      <h1>Timer Application</h1>
      <p className="status">Status: {status}</p>

      <div className="time">{elapsedSeconds}s</div>

      <div className="goal-area">
        <label htmlFor="goal">Goal Seconds</label>
        <input
          id="goal"
          type="number"
          min="0"
          step="1"
          value={goalInput}
          onChange={(e) => {
            setGoalInput(e.target.value);
            setGoalReached(false);
          }}
        />
      </div>

      <div className="button-row">
        <button onClick={handleStart} disabled={status === 'Running'}>
          Start
        </button>
        <button onClick={handlePause} disabled={status !== 'Running'}>
          Pause
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>

      {goalReached && (
        <p className="alert" role="status">
          Goal reached: {normalizedGoalSeconds}s
        </p>
      )}
    </main>
  );
}

export default App;
