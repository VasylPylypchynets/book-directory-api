import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().min(1, "title is required"),
  pageCount: z.number().int().positive("number must be positive"),
  publishedDate: z.object({
    date: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: "Date format is not correct",
    }),
  }),
  thumbnailUrl: z.string().url().optional().nullable(),
  shortDescription: z.string().optional().nullable(),
  longDescription: z.string().optional().nullable(),
  status: z.string().default("PUBLISH"),
  authors: z.array(z.string()).nonempty("Must have at least one author"),
});

export const validateBook = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    bookSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        message: "Validation error",
        errors: error.issues,
      });
    }
    res.status(500).json({ message: "Server error" });
  }
};
