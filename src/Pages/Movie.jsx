import React from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
const MoviePlayer = () => {
  const { id } = useParams();
  const location = useLocation();
  const { title } = location.state || { title: 'Unknown Movie' };

  return (
    <div className="min-h-screen flex  items-center justify-center bg-slate-100 px-6">
        <div className='flex justify-between items-center border rounded-xl px-5 py-4'>
      <div className='flex justify-between items-center border rounded-xl px-5 py-4'>
        <h1>Now Playing: {title}</h1>
        </div>
        <div className='flex justify-between items-center border rounded-xl px-5 py-4'>
      <p>Enjoy your exclusive rental!</p>
        </div>
        <div className='flex justify-between items-center border rounded-xl px-5 py-4'>
      <Link to="/home" className="back-link">Back to Rentals</Link>
        </div>
        </div>
    </div>
  );
};

export default MoviePlayer;
