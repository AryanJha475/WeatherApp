import { Router } from 'express';
import {
  createWeatherRecord,
  getAllWeatherRecords,
  getWeatherRecordById,
  updateWeatherRecord,
  deleteWeatherRecord,
  getLiveWeather,
  getLiveWeatherByCoords
} from '../controllers/weatherController';
import { validate } from '../middleware/validate';
import { createWeatherSchema, updateWeatherSchema } from '../validators/weatherSchema';

const router = Router();

// Live endpoints
router.get('/live', getLiveWeather);
router.get('/live/coordinates', getLiveWeatherByCoords);

// CRUD operations
router.get('/', getAllWeatherRecords);
router.get('/:id', getWeatherRecordById);
router.post('/', validate(createWeatherSchema), createWeatherRecord);
router.put('/:id', validate(updateWeatherSchema), updateWeatherRecord);
router.delete('/:id', deleteWeatherRecord);

export default router;
