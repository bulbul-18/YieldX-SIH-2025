
const errorHandler = (err, req,res, next) => {
  console.error("❌ Error occurred:", err.stack);
 res.status(500).json({
    message: "Error occurred",
    error : err.message
 })
}

export default errorHandler;