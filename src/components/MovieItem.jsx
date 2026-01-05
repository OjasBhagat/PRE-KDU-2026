import React, { useState, useEffect, useRef } from 'react';

const MovieItem = ({ movie, onWatchNow }) => {
  const [timeLeft, setTimeLeft] = useState(movie.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const timerRef = useRef(null);

  const startCountdown = () => {
    setIsRunning(true);
    setIsFinished(false);
  };

  const resetCountdown = () => {
    setIsRunning(false);
    setIsFinished(false);
    setTimeLeft(movie.duration);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      clearInterval(timerRef.current);
      setIsRunning(false);
      setIsFinished(true);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  return (
    <div className='flex justify-between items-center border rounded-xl px-5 py-4'>
      <h2>{movie.title}</h2>
      {isFinished ? (
        <button onClick={() => onWatchNow(movie.id)} >
          Watch Now
        </button>
      ) : (
        <div>
          <p>Time Left: {timeLeft}s</p>
          {!isRunning ? (
            <button className='border' onClick={startCountdown}>
              Start Countdown
            </button>
          ) : (
            <button onClick={resetCountdown}>
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default MovieItem;
