import React from 'react';
import { Card } from "@heroui/react";
import { FaHeart } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
import { Chip } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";



const PhotoCard = ({ photo }) => {
    return (
        <Card className=" border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-md hover:shadow-lg transition">
            <div className="relative w-full aspect-square">
                <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    className="object-cover rounded-lg"
                />
                <Chip className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded" size="xs">
                    {photo.category}
                </Chip>
            </div>
            <div >
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">{photo.title}</h3>
            </div>
            <div className='flex items-center gap-2'>
                <p><FaHeart /></p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{photo.likes} likes</p>
            </div>
            <div className='flex items-center gap-2'>
                <p><FaDownload /></p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{photo.downloads} downloads</p>
            </div>

            <Link href={`/all-photos/${photo.id}`} className="w-full mt-4 py-2 bg-linear-to-r from-pink-500 via-purple-500 to-red-500 text-white rounded-lg text-sm font-medium hover:scale-[1.02] hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-white/10 transition text-center">
                View Details
            </Link>

        </Card>
    );
}

export default PhotoCard;
