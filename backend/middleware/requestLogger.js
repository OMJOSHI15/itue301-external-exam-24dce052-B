// Logs [METHOD] [PATH] [STATUS] [RESPONSE-TIME ms] once the response has been sent
module.exports = function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    console.log(
      `${new Date().toISOString()} [${req.method}] [${req.originalUrl}] [${res.statusCode}] [${Date.now() - start} ms]`
    );
  });
  next();
};
