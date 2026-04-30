import React from 'react';
import { FaHeart } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";

const PhotoDetailsPage = async ({ params }) => {
    const { id } = await params;
    const res = await fetch("https://pixgen-jade.vercel.app/data.json");
    const photos = await res.json();
    const photo = photos.find(p => p.id === parseInt(id));


    return (
        <>
            <div>
                <h2 className="text-3xl font-bold text-center mb-8 mt-12 text-gray-800 dark:text-gray-200">Photo Details </h2>
            </div>
            <div className="max-w-5xl mx-auto p-5">
            
                <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        className="object-cover w-full"
                    />
                </div>

                <div className="mt-6 space-y-4">
                    <h1 className="text-3xl font-bold">{photo.title}</h1>

                    <p className="text-gray-600">{photo.prompt}</p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <span className="font-semibold">Category:</span> {photo.category}
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <span className="font-semibold">Model:</span> {photo.model}
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg">
                            <span className="font-semibold">Resolution:</span>{" "}
                            {photo.resolution}
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg flex items-center gap-2">
                            <span className="font-semibold">Likes:</span><FaHeart />{photo.likes}
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg flex items-center gap-2">
                            <span className="font-semibold">Downloads:</span> <FaDownload /> {photo.downloads}
                        </div>
                        <div className="bg-gray-100 p-3 rounded-lg ">
                            <span className="font-semibold">Created:</span>{" "}
                            {new Date(photo.createdAt).toLocaleDateString()}
                        </div>
                    </div>

                   
                    <div className="mt-4">
                        <h3 className="font-semibold mb-2">Tags:</h3>
                        <div className="flex flex-wrap gap-2">
                            {photo.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default PhotoDetailsPage;

