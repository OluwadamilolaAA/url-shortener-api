import express from "express";
import linkRoutes from "./links/link.route.js"
import errorHandler from "./middleware/error.middleware.js";

const app = express();


app.use(express.json());

app.use("/api", linkRoutes)
app.get("/", (req, res) => {
  res.status(200).json({
    message: "URL Shortener API is running!",
  });
});

app.use(errorHandler);

export default app;
