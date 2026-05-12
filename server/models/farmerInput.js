import  Mongoose  from "mongoose";

const farmerInputSchema = new Mongoose.Schema({
  crop: { type: String, required: true },
  farmSize: { type: Number, required: true },
  soil: { type: String, required: true },
  fertilizer: String,
  location: String,
  weather: {
    temperature: Number,
    rainfall: Number,
    humidity: Number,
  },
  prediction: {
    yield: Number,
    quality: String,
    advice: String,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default Mongoose.model("farmerInput", farmerInputSchema);
