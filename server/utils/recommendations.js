
export const generateRecommendations = (input, prediction) => {
  const { crop, fertilizer, pesticide, weather } = input;
  const recs = [];

  // Fertilizer optimization
  if (!fertilizer || fertilizer === "none") {
    recs.push("Apply balanced NPK fertilizer for better growth.");
  } else if (fertilizer.toLowerCase().includes("urea")) {
    recs.push("Avoid overusing urea. Add organic compost for soil health.");
  }

  // Pesticide advice
  if (!pesticide || pesticide === "none") {
    if (["rice", "maize"].includes(crop.toLowerCase()) && weather.humidity > 70) {
      recs.push("High humidity detected. Use preventive fungicide for fungal risks.");
    }
  } else {
    recs.push("Pesticide usage is good, monitor crop weekly for pests.");
  }

  // Weather based irrigation advice
  if (weather.rainfall < 50) {
    recs.push("Low rainfall expected. Irrigate twice this week.");
  } else {
    recs.push("Rainfall sufficient. Reduce irrigation to save water.");
  }

  // Crop-specific advice
  if (crop.toLowerCase() === "wheat" && weather.temperature > 32) {
    recs.push("High temp may reduce wheat yield. Mulching recommended.");
  }

  // If no advice generated
  if (recs.length === 0) {
    recs.push("Conditions are good. Continue regular farming practices.");
  }

  return {
    yield: prediction.yield,
    quality: prediction.quality,
    advice: recs,
  };
};
