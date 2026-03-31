import { prisma } from "../utils/prisma.js";

export const BooksRepository = {
  findAll: async () => {
    return await prisma.book.findMany();
  },

  findById: async (id: string) => {
    return await prisma.book.findUnique({
      where: { id },
    });
  },

  create: async (data: any) => {
    return await prisma.book.create({
      data: {
        title: data.title,
        pageCount: data.pageCount,
        publishedDate: data.publishedDate,
        thumbnailUrl: data.thumbnailUrl,
        shortDescription: data.shortDescription,
        longDescription: data.longDescription,
        status: data.status || "PUBLISH",
        authors: data.authors,
      },
    });
  },

  update: async (id: string, data: any) => {
    return await prisma.book.update({
      where: { id },
      data,
    });
  },

  remove: async (id: string) => {
    return await prisma.book.delete({
      where: { id },
    });
  },
};
