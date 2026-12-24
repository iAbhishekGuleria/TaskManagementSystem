
const error = (err, req, res, next) => {
  console.error("BACKEND ERROR:", err);

  res.status(err.status || 500).json({
    message: err.message || "Server error"
  });
};

module.exports = error;
