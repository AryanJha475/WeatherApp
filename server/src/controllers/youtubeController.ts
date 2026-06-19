import { Request, Response, NextFunction } from 'express';
import axios from 'axios';

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

export const getYoutubeVideos = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { location } = req.query;
    if (!location || typeof location !== 'string') {
      return res.status(400).json({ error: "Location query parameter is required" });
    }

    const q = `${location} travel tourism`;
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(q)}&type=video&maxResults=4&key=${YOUTUBE_API_KEY}`;

    const response = await axios.get(url);
    
    if (!response.data || !response.data.items) {
      return res.json([]);
    }

    const videos = response.data.items.map((item: any) => ({
      videoId: item.id.videoId,
      title: item.snippet.title,
      thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url,
      channelName: item.snippet.channelTitle
    }));

    res.json(videos);
  } catch (error) {
    console.error("YouTube API Error:", error);
    res.json([]); // Non-blocking, return empty array on failure
  }
};
