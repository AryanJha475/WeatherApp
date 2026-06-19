import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

const handleApiError = (err: any) => {
  const message = err.response?.data?.error || err.message || "Something went wrong.";
  throw new Error(message);
};

export const fetchLiveWeather = async (location: string) => {
  try {
    const res = await api.get(`/weather/live?location=${encodeURIComponent(location)}`);
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const fetchLiveWeatherByCoords = async (lat: number, lon: number) => {
  try {
    const res = await api.get(`/weather/live/coordinates?lat=${lat}&lon=${lon}`);
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const fetchHistory = async () => {
  try {
    const res = await api.get('/weather');
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const createRecord = async (data: any) => {
  try {
    const res = await api.post('/weather', data);
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const updateRecord = async (id: number, data: any) => {
  try {
    const res = await api.put(`/weather/${id}`, data);
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const deleteRecord = async (id: number) => {
  try {
    const res = await api.delete(`/weather/${id}`);
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const fetchYoutube = async (location: string) => {
  try {
    const res = await api.get(`/youtube?location=${encodeURIComponent(location)}`);
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

export const exportData = async (format: string) => {
  try {
    const res = await api.get(`/export?format=${format}`, { responseType: 'blob' });
    
    // Create an object URL for the blob
    const url = window.URL.createObjectURL(new Blob([res.data]));
    
    // Get filename from content-disposition header if available
    const disposition = res.headers['content-disposition'];
    let filename = `weather_records.${format}`;
    if (disposition && disposition.includes('filename=')) {
      filename = disposition.split('filename=')[1].replace(/"/g, '');
    }

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (err) {
    handleApiError(err);
  }
};
