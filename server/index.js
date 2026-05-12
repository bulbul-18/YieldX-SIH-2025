import { express, bodyParser, cors } from "./requirement.js";
import connectDB from "./db/connect.js";
import errorHandler from "./middleware/errorHandler.js";
import dotenv from "dotenv";
dotenv.config();


import predictRoutes from "./routes/predictRoutes.js";
import dashboardRoutes from "./routes/dashboardRoute.js";

const app = express();
connectDB();

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api", predictRoutes);
app.use("/api", dashboardRoutes);

// Error Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
