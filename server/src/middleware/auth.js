import jwt from "jsonwebtoken";
export default function auth(req, res, next) {
  const token = req.cookies.session;
  if (!token) return res.status(401).json({ message: "Please sign in" });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch {
    res.clearCookie("session");
    return res
      .status(401)
      .json({ message: "Session expired. Please sign in again." });
  }
}
