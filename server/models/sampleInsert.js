import mongoose from "mongoose";
import farmerInput from "./farmerInput.js";



import dotenv from "dotenv";
dotenv.config();


const connectDB= async()=>{

    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/sih25",{
            useNewUrlParser:true,
            useUnifiedTopology:true
        });
        console.log(" ✅MongoDB connected");
    }catch(error){
        console.error("❌ MongoDB connection error:", error.message);
        process.exit(1);
    }
}



const samples = [];

const sample1= {

     crop: "Wheat",
  farmeSize: 4.5,
  soil: "Loamy",
  fertilizer: "Urea",
  location: "Ghaziabad, UP",
  weather: {
    temperature: 28,
    rainfall: 120,
    humidity: 65
  },
  prediction: {
    yield: 3.2,
    quality: "High",
    advice: "Use organic compost and monitor soil moisture weekly."
  }
};

const sample2= {

     crop: "Rice",
     farmeSize: 3.2,
     soil: "Clay",
     fertilizer: "DAP",
     location: "Patna, Bihar",
     weather: {
       temperature: 30,
       rainfall: 220,
       humidity: 80
     },
     prediction: {
       yield: 2.8,
       quality: "Medium",
       advice: "Ensure proper water drainage and apply nitrogen-rich fertilizer during tillering stage."
     },
     createdAt: new Date()
   };

const sample3= {
  crop: "Maize",
  farmeSize: 5.0,
  soil: "Sandy Loam",
  fertilizer: "NPK",
  location: "Indore, MP",
  weather: {
    temperature: 32,
    rainfall: 150,
    humidity: 55
  },
  prediction: {
    yield: 4.1,
    quality: "High",
    advice: "Use hybrid seeds and maintain consistent irrigation during flowering."
  },
  createdAt: new Date()

}

const sample4= {
  crop: "Sugarcane",
  farmeSize: 6.5,
  soil: "Alluvial",
  fertilizer: "Organic compost",
  location: "Meerut, UP",
  weather: {
    temperature: 34,
    rainfall: 180,
    humidity: 70
  },
  prediction: {
    yield: 5.6,
    quality: "Premium",
    advice: "Apply mulch to retain soil moisture and prevent weed growth."
  },
  createdAt: new Date()
}

samples.push(sample1);
samples.push(sample2);
samples.push(sample3);
samples.push(sample4);


connectDB();
farmerInput.insertMany(samples)
.then(doc=> {
    console.log("Data inserted successfully:", doc);
})
.catch(err => {
    console.error("Error inserting data:", err);
});