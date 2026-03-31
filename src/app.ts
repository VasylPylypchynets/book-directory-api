import "dotenv/config";
import express from "express";
import bookRouter from "./api/books.router.js";

const app = express();

app.use(express.json());
app.use("/api/books", bookRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port: http://localhost:${PORT}`);
});
