import farmerInput from "../models/farmerInput.js";


export const getDashboardData = async (req, res, next) => {
  try {
    const data = await farmerInput.find();
    res.json(data);
  } catch (err) {
    next(err);
  }
};
