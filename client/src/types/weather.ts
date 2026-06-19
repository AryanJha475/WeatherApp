export interface WeatherRecord {
  id: number;
  location: string;
  latitude: number;
  longitude: number;
  dateFrom: string;
  dateTo: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  country: string;
  createdAt: string;
  updatedAt: string;
}

export interface LiveWeather {
  current: {
    name: string;
    sys: { country: string };
    main: { temp: number; feels_like: number; humidity: number };
    wind: { speed: number };
    weather: Array<{ description: string; icon: string }>;
    coord: { lat: number; lon: number };
  };
  forecast: Array<{
    dt_txt: string;
    main: { temp_min: number; temp_max: number };
    weather: Array<{ description: string; icon: string }>;
  }>;
  airQuality: {
    aqi: number;
    label: string;
  };
}

export interface YoutubeVideo {
  videoId: string;
  title: string;
  thumbnail: string;
  channelName: string;
}
