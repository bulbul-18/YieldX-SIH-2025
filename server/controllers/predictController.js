import FarmerInput from "../models/farmerInput.js";
import { axios } from "../requirement.js";
import { generateRecommendations } from "../utils/recommendations.js";

// Weather API function
const fetchWeather = async (location) => {
  const apiKey = process.env.WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;

  const res = await axios.get(url);
  return {
    temperature: res.data.main.temp,
    humidity: res.data.main.humidity,
    rainfall: res.data.rain?.["1h"] || 0,
  };
};

// Prediction Controller
export const predictYield = async (req, res, next) => {
  try {
    const { crop, soil, farmSize, fertilizer, location } = req.body;

    // 1. Fetch weather
    const weather = await fetchWeather(location);
    console.log("Fetched weather:", weather);
    
try {

    // 2. Call ML model server
    const mlResponse = await axios.post(`${process.env.ML_SERVER}/predict`, {
      crop,
      soil,
      farmSize,
      fertilizer,
      weather,
    });

    const prediction = mlResponse.data;
} catch (error) {
    console.error("Error calling ML model server:", error.message);
    throw error;
}

    //genetaing recommendations
   const result = generateRecommendations(
      { crop, fertilizer, pesticide, weather },
      prediction
    );

    // 3. Save to DB
    const farmerInput = new FarmerInput({
      crop,
      soil,
      farmSize,
      fertilizer,
      location,
      weather,
      prediction: result,
    });

    await farmerInput.save();

    res.status(200).json({ 
        message: "Prediction successful",
        success: true,
        prediction: result
    });
  } catch (err) {
    console.error(`Error in predictYield: ${err.message} - Stack: ${err.stack} with status ${err.status || 500}`);
    next(err);
  }
};
