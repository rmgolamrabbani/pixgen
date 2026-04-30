import React from 'react';
import PhotoCard from "@/components/PhotoCard";

const AllPhotosPage = async () => {
    const res = await fetch("https://pixgen-jade.vercel.app/data.json");
    const photos = await res.json();


    return (
        <div>
            <h2 className="text-3xl font-bold text-center mb-8 mt-12 text-gray-800 dark:text-gray-200">All Photos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map((photo) => (
                    <PhotoCard key={photo.id} photo={photo} />
                ))}
            </div>
        </div>
    );
}

export default AllPhotosPage;

