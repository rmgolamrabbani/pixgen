import React from 'react';
import PhotoCard from './PhotoCard';

const TopGenerations = async () => {
    const res = await fetch("https://pixgen-jade.vercel.app/data.json");
    const data = await res.json();
    const topPhotos = data.slice(0, 8); 
    
    
    return (
        <div>
            <h2 className="text-3xl font-bold text-center mb-8 mt-12 text-gray-800 dark:text-gray-200">Top Generations</h2>
            <div className=" grid-cols-4 gap-6 px-4 md:px-0 grid">
                {topPhotos.map(photo => <PhotoCard key={photo.id} photo={photo} />)}
            </div>
        </div>
    );
}

export default TopGenerations;
