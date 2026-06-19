export const getAqiLabel = (aqi: number): string => {
  const mapping: Record<number, string> = {
    1: "Good",
    2: "Fair",
    3: "Moderate",
    4: "Poor",
    5: "Very Poor"
  };
  return mapping[aqi] || "Unknown";
};
