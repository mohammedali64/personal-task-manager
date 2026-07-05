const requests = new Map();

const windowMs = 15 * 60 * 1000;
const maxRequests = 10;

const rateLimiter = (req, res, next) => {
  const key = req.ip;
  const now = Date.now();
  const userRequests = requests.get(key) || [];

  const recentRequests = userRequests.filter((time) => now - time < windowMs);
  const remainingRequests = Math.max(
    maxRequests - recentRequests.length - 1,
    0,
  );

  res.setHeader("X-RateLimit-Limit", maxRequests);
  res.setHeader("X-RateLimit-Remaining", remainingRequests);

  if (recentRequests.length >= maxRequests) {
    const error = new Error("Too many requests, please try again later");
    error.status = 429;
    return next(error);
  }

  recentRequests.push(now);
  requests.set(key, recentRequests);

  return next();
};

setInterval(() => {
  const now = Date.now();

  requests.forEach((userRequests, key) => {
    const recentRequests = userRequests.filter((time) => now - time < windowMs);

    if (recentRequests.length === 0) {
      requests.delete(key);
      return;
    }

    requests.set(key, recentRequests);
  });
}, windowMs);

export default rateLimiter;
