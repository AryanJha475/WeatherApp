import React, { useEffect, useState } from 'react';
import type { YoutubeVideo } from '../types/weather';
import { fetchYoutube } from '../services/api';
import { FaYoutube, FaSpinner } from 'react-icons/fa';

interface YoutubeSectionProps {
  location: string;
}

export const YoutubeSection: React.FC<YoutubeSectionProps> = ({ location }) => {
  const [videos, setVideos] = useState<YoutubeVideo[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadVideos = async () => {
      setLoading(true);
      try {
        const data = await fetchYoutube(location);
        if (isMounted) setVideos(data || []);
      } catch (error) {
        console.error(error);
        if (isMounted) setVideos([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (location) {
      loadVideos();
    }

    return () => {
      isMounted = false;
    };
  }, [location]);

  return (
    <div className="w-full bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-700/50 mt-6">
      <div className="flex items-center gap-3 mb-6">
        <FaYoutube className="text-red-500 text-3xl" />
        <h3 className="text-xl font-bold text-white">Explore {location}</h3>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-48">
          <FaSpinner className="animate-spin text-blue-500 text-3xl" />
        </div>
      ) : videos.length === 0 ? (
        <div className="flex justify-center items-center h-48 bg-slate-900/50 rounded-xl border border-dashed border-slate-600">
          <p className="text-slate-400">No videos found for this location.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <a
              key={video.videoId}
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-slate-900/60 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 border border-slate-700/50"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaYoutube className="text-red-600 text-5xl drop-shadow-lg" />
                </div>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-white font-semibold text-sm line-clamp-2 mb-2 group-hover:text-blue-400 transition-colors">
                  {video.title}
                </h4>
                <p className="text-slate-400 text-xs mt-auto">
                  {video.channelName}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
