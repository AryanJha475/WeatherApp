export const processForecast = (list: any[]) => {
  const dailyForecasts: Record<string, any> = {};

  list.forEach((item) => {
    // Extract date string YYYY-MM-DD
    const date = item.dt_txt.split(" ")[0];

    // Initialize if not present
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = [];
    }
    dailyForecasts[date].push(item);
  });

  const processed: any[] = [];
  const dates = Object.keys(dailyForecasts).sort();

  // For each distinct date, find the entry closest to 12:00:00
  for (const date of dates) {
    if (processed.length >= 5) break;

    const entries = dailyForecasts[date];
    let closestEntry = entries[0];
    let minDiff = Infinity;

    entries.forEach((entry: any) => {
      const time = entry.dt_txt.split(" ")[1]; // HH:mm:ss
      const hours = parseInt(time.split(":")[0], 10);
      const diff = Math.abs(12 - hours);
      if (diff < minDiff) {
        minDiff = diff;
        closestEntry = entry;
      }
    });

    processed.push(closestEntry);
  }

  return processed;
};
