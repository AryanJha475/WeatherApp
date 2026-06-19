import React from 'react';
import type { LiveWeather } from '../types/weather';

interface ForecastSectionProps {
  forecast: LiveWeather['forecast'];
}

export const ForecastSection: React.FC<ForecastSectionProps> = ({ forecast }) => {
  return (
    <div className="bg-slate-800/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-700/50 w-full md:w-1/2">
      <h3 className="text-xl font-bold text-white mb-6">5-Day Forecast</h3>
      <div className="flex overflow-x-auto lg:grid lg:grid-cols-5 gap-4 pb-4 lg:pb-0 scrollbar-hide">
        {forecast.map((day, index) => {
          const date = new Date(day.dt_txt);
          const dayName = index === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
          const iconUrl = `https://openweathermap.org/img/wn/${day.weather[0]?.icon}@2x.png`;

          return (
            <div key={day.dt_txt} className="flex-shrink-0 w-32 lg:w-auto bg-slate-900/60 rounded-xl p-4 flex flex-col items-center justify-center transition-transform hover:-translate-y-1 hover:shadow-lg border border-slate-700/30">
              <p className="text-slate-300 font-medium mb-2">{dayName}</p>
              <img src={iconUrl} alt={day.weather[0]?.description} className="w-16 h-16 drop-shadow-md" />
              <div className="flex gap-2 text-sm font-bold mt-2">
                <span className="text-white">{Math.round(day.main.temp_max)}°</span>
                <span className="text-slate-500">{Math.round(day.main.temp_min)}°</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 capitalize text-center leading-tight">
                {day.weather[0]?.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
