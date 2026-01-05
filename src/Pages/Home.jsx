import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieItem from '../components/MovieItem';

const initialMovies = [
  { id: 1, title: 'abc', duration: 10 },
  { id: 2, title: 'abcd', duration: 10 },
  { id: 3, title: 'xyz', duration: 10 },
];

  function Home(){
  const [movies, setMovies] = useState(initialMovies);
  const navigate =  useNavigate();

  const handleWatchNow = (movieId) => {

    const movie = movies.find(m => m.id === movieId);
    if (movie) {
      navigate(`/play/${movie.id}`, { state: { title: movie.title } });
    }
  }

  return (
    <>
      <h1>Premium Rentals</h1>
    <div className='min-h-screen flex items-center justify-center bg-slate-100 px-6'>
      <div className='flex justify-between items-center border rounded-xl px-5 py-4'>
        {movies.map((movie) => (
            <MovieItem
            key={movie.id}
            movie={movie}
            onWatchNow={handleWatchNow}
            />
        ))}
      </div>
    </div>
        </>
  );
};

export default Home;
