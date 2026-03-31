import { Router } from "express";
import { BooksController } from "./books.controller.js";
import { validateBook } from "../middlewares/validation.middleware.js";

const router = Router();

router.get("/", BooksController.getAll);
router.get("/:id", BooksController.getById);
router.post("/", validateBook, BooksController.create);
router.put("/:id", validateBook, BooksController.update);
router.delete("/:id", BooksController.delete);

export default router;
