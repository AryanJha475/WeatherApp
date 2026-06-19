import { Router } from 'express';
import { getYoutubeVideos } from '../controllers/youtubeController';

const router = Router();

router.get('/', getYoutubeVideos);

export default router;
