import type { Request, Response } from "express";
import { BooksRepository } from "../entity/books.repository.js";

export const BooksController = {
  getAll: async (req: Request, res: Response) => {
    try {
      const books = await BooksRepository.findAll();

      res.json(books);
    } catch (error) {
      res.status(500).json({
        message: "Can not get books list",
        error: error,
      });
    }
  },

  getById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      if (!id || typeof id !== "string") {
        return res.status(400).json({ message: "Invalid book ID" });
      }

      const book = await BooksRepository.findById(id);

      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }

      res.json(book);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error getting book by id", error: error });
    }
  },

  create: async (req: Request, res: Response) => {
    try {
      const newBook = await BooksRepository.create(req.body);

      res.status(201).json(newBook);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Can not create book", error: error });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      if (!id || typeof id !== "string") {
        return res.status(400).json({ message: "Invalid book ID" });
      }

      const existingBook = await BooksRepository.findById(id);

      if (!existingBook) {
        return res.status(404).json({ message: "Book not found" });
      }

      const updatedBook = await BooksRepository.update(id, req.body);

      res.json(updatedBook);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Can not update book.", error: error });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      if (!id || typeof id !== "string") {
        return res.status(400).json({ message: "Invalid book ID" });
      }

      const existingBook = await BooksRepository.findById(id);
      
      if (!existingBook) {
        return res
          .status(404)
          .json({ message: "Can not delete book. Book not found." });
      }

      await BooksRepository.remove(id);
      
      res.status(204).send();
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error deleting book.", error: error });
    }
  },
};
