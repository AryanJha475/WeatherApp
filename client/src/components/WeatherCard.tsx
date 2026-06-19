import React from 'react';
import type { LiveWeather } from '../types/weather';
import { FaTemperatureHigh, FaWind, FaTint } from 'react-icons/fa';

interface WeatherCardProps {
  weather: LiveWeather;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const { current, airQuality } = weather;
  const iconUrl = `https://openweathermap.org/img/wn/${current.weather[0]?.icon}@4x.png`;

  const getAqiColor = (label: string) => {
    switch (label) {
      case 'Good': return 'text-green-400 border-green-400';
      case 'Fair': return 'text-yellow-400 border-yellow-400';
      case 'Moderate': return 'text-orange-400 border-orange-400';
      case 'Poor': return 'text-red-400 border-red-400';
      case 'Very Poor': return 'text-purple-400 border-purple-400';
      default: return 'text-slate-400 border-slate-400';
    }
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-700/50 w-full md:w-1/2 flex flex-col items-center sm:items-start transition-all hover:shadow-2xl">
      <div className="flex flex-col sm:flex-row items-center justify-between w-full">
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
            {current.name}, {current.sys.country}
          </h2>
          <p className="text-slate-400 capitalize text-lg font-medium">{current.weather[0]?.description}</p>
        </div>
        <div className={`mt-4 sm:mt-0 px-4 py-1.5 rounded-full border-2 font-semibold text-sm ${getAqiColor(airQuality.label)}`}>
          AQI: {airQuality.label}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between w-full mt-6 sm:mt-2">
        <div className="flex items-center">
          <img src={iconUrl} alt="Weather icon" className="w-32 h-32 drop-shadow-lg" />
          <div className="ml-2">
            <span className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
              {Math.round(current.main.temp)}°
            </span>
            <span className="text-2xl text-slate-500 font-bold ml-1">C</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-6 sm:mt-0 bg-slate-900/50 p-4 rounded-xl w-full sm:w-auto">
          <div className="flex items-center gap-3 text-slate-300">
            <FaTemperatureHigh className="text-orange-400 text-xl" />
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Feels Like</p>
              <p className="text-lg font-semibold">{Math.round(current.main.feels_like)}°C</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <FaTint className="text-blue-400 text-xl" />
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Humidity</p>
              <p className="text-lg font-semibold">{current.main.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <FaWind className="text-teal-400 text-xl" />
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Wind Speed</p>
              <p className="text-lg font-semibold">{current.wind.speed} km/h</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
