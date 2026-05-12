import express from "express";
import { predictYield } from "../controllers/predictController.js";

const router = express.Router();

router.post("/predict", predictYield);

export default router;