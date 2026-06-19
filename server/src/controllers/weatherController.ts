import { Request, Response, NextFunction } from 'express';
import axios from 'axios';
import { prisma } from '../lib/prisma';
import { processForecast } from '../utils/forecast';
import { getAqiLabel } from '../utils/aqi';

const OWM_API_KEY = process.env.OPENWEATHER_API_KEY;

export const createWeatherRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { location, dateFrom, dateTo } = req.body;

    // 1. Geocode
    const geoRes = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${OWM_API_KEY}`);
    if (!geoRes.data || geoRes.data.length === 0) {
      return res.status(404).json({ error: "Location not found. Please check your input." });
    }
    const { lat, lon, name, country } = geoRes.data[0];

    // 2. Current Weather
    const weatherRes = await axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`);
    const weather = weatherRes.data;

    // 3. Save to DB
    const record = await prisma.weatherRecord.create({
      data: {
        location: name,
        latitude: lat,
        longitude: lon,
        dateFrom: new Date(dateFrom),
        dateTo: new Date(dateTo),
        temperature: weather.main.temp,
        feelsLike: weather.main.feels_like,
        humidity: weather.main.humidity,
        windSpeed: weather.wind.speed,
        description: weather.weather[0].description,
        icon: weather.weather[0].icon,
        country: country || weather.sys.country || '',
        rawData: weather
      }
    });

    res.status(201).json(record);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      return res.status(502).json({ error: "Weather data service is temporarily unavailable." });
    }
    next(error);
  }
};

export const getAllWeatherRecords = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const records = await prisma.weatherRecord.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(records);
  } catch (error) {
    next(error);
  }
};

export const getWeatherRecordById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const record = await prisma.weatherRecord.findUnique({ where: { id } });
    if (!record) {
      return res.status(404).json({ error: "Record not found" });
    }
    res.json(record);
  } catch (error) {
    next(error);
  }
};

export const updateWeatherRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { location, dateFrom, dateTo } = req.body;

    const existing = await prisma.weatherRecord.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Record not found" });
    }

    const updateData: any = {};
    if (dateFrom) updateData.dateFrom = new Date(dateFrom);
    if (dateTo) updateData.dateTo = new Date(dateTo);

    if (location && location !== existing.location) {
      const geoRes = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${OWM_API_KEY}`);
      if (!geoRes.data || geoRes.data.length === 0) {
        return res.status(404).json({ error: "Location not found. Please check your input." });
      }
      const { lat, lon, name, country } = geoRes.data[0];

      const weatherRes = await axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`);
      const weather = weatherRes.data;

      updateData.location = name;
      updateData.latitude = lat;
      updateData.longitude = lon;
      updateData.country = country || weather.sys.country || '';
      updateData.temperature = weather.main.temp;
      updateData.feelsLike = weather.main.feels_like;
      updateData.humidity = weather.main.humidity;
      updateData.windSpeed = weather.wind.speed;
      updateData.description = weather.weather[0].description;
      updateData.icon = weather.weather[0].icon;
      updateData.rawData = weather;
    }

    const updated = await prisma.weatherRecord.update({
      where: { id },
      data: updateData
    });

    res.json(updated);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      return res.status(502).json({ error: "Weather data service is temporarily unavailable." });
    }
    next(error);
  }
};

export const deleteWeatherRecord = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id, 10);
    const existing = await prisma.weatherRecord.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Record not found" });
    }
    await prisma.weatherRecord.delete({ where: { id } });
    res.json({ message: "Record deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const getLiveWeather = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { location } = req.query;
    if (!location || typeof location !== 'string') {
      return res.status(400).json({ error: "Location query parameter is required" });
    }

    const geoRes = await axios.get(`http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${OWM_API_KEY}`);
    if (!geoRes.data || geoRes.data.length === 0) {
      return res.status(404).json({ error: "Location not found. Please check spelling or try a different format." });
    }
    const { lat, lon, name, country } = geoRes.data[0];

    const [currentRes, forecastRes, aqiRes] = await Promise.all([
      axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`),
      axios.get(`http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`),
      axios.get(`http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}`)
    ]);

    const current = currentRes.data;
    const forecast = processForecast(forecastRes.data.list);
    const aqiData = aqiRes.data.list[0].main.aqi;

    res.json({
      current: { ...current, name, sys: { ...current.sys, country: country || current.sys.country } },
      forecast,
      airQuality: { aqi: aqiData, label: getAqiLabel(aqiData) }
    });
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      return res.status(502).json({ error: "Weather data service is temporarily unavailable." });
    }
    next(error);
  }
};

export const getLiveWeatherByCoords = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lat = parseFloat(req.query.lat as string);
    const lon = parseFloat(req.query.lon as string);

    if (isNaN(lat) || isNaN(lon)) {
      return res.status(400).json({ error: "Valid lat and lon query parameters are required" });
    }

    const [currentRes, forecastRes, aqiRes, geoRes] = await Promise.all([
      axios.get(`http://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`),
      axios.get(`http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`),
      axios.get(`http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}`),
      axios.get(`http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${OWM_API_KEY}`)
    ]);

    const current = currentRes.data;
    const geo = geoRes.data && geoRes.data.length > 0 ? geoRes.data[0] : null;
    const name = geo ? geo.name : current.name;
    const country = geo ? geo.country : current.sys.country;

    const forecast = processForecast(forecastRes.data.list);
    const aqiData = aqiRes.data.list[0].main.aqi;

    res.json({
      current: { ...current, name, sys: { ...current.sys, country } },
      forecast,
      airQuality: { aqi: aqiData, label: getAqiLabel(aqiData) }
    });
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      return res.status(502).json({ error: "Weather data service is temporarily unavailable." });
    }
    next(error);
  }
};
