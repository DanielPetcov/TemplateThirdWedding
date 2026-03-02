"use client";

import { useState } from "react";
import { Play } from "lucide-react";

export default function VideoPlayer({ videoId }: { videoId: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative w-full aspect-video cursor-pointer">
      {play ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <div onClick={() => setPlay(true)} className="relative aspect-video">
          <img
            src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
            alt="video thumbnail"
            className="absolute inset-0 w-full h-full object-cover z-1"
          />
          <div className="absolute top-1/2 left-1/2 -translate-1/2 bg-white rounded-full p-5 z-2">
            <Play className="text-black fill-current" />
          </div>
        </div>
      )}
      <div className="absolute top-2 lg:top-6 -left-1 lg:-left-6 outline-4 lg:outline-8 outline-[#5B5B5B] w-full h-full" />
    </div>
  );
}
