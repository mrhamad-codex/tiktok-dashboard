const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
// MOCK DATA (replace with TikTok API later)
let followers = Array.from({ length: 100 }).map((_, i) => ({
  id: i + 1,
  username: `user_${i + 1}`,
  followersCount: Math.floor(Math.random() * 20000),
  likes: Math.floor(Math.random() * 500000),
}));
// GET ALL
app.get("/followers", (req, res) => {
  res.json(followers);
});
// RANDOM 10
app.get("/followers/random", (req, res) => {
  const shuffled = [...followers].sort(() => Math.random() - 0.5);
  res.json(shuffled.slice(0, 10));
});
// TOP 10
app.get("/followers/top", (req, res) => {
  const top = [...followers]
    .sort((a, b) => b.followersCount - a.followersCount)
    .slice(0, 10);
  res.json(top);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Backend running on port", PORT));
