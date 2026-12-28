import type { Request, Response } from "express";
import { type Book, BookModel } from "../models/bookModel.ts";

type IdRequest = Request<{ id: string }>;

// These functions are async because the database takes time to answer.
// If an await fails, Express 5 passes the error to errorHandler, so there is
// no try/catch here.

// Keeps only the fields a client may set, so nobody can change _id or createdAt.
// The schema checks the values when the book is saved.
function pickBookFields(body: Partial<Book> = {}): Partial<Book> {
  const fields: Partial<Book> = {};
  if (body.title !== undefined) fields.title = body.title;
  if (body.author !== undefined) fields.author = body.author;
  if (body.year !== undefined) fields.year = body.year;
  if (body.read !== undefined) fields.read = body.read;
  return fields;
}

function sendNotFound(res: Response): void {
  res.status(404).json({ error: "Book not found" });
}

// CREATE
export async function createBook(req: Request, res: Response): Promise<void> {
  const book = new BookModel(pickBookFields(req.body));
  await book.save();
  res.status(201).json(book);
}

// READ all, newest first
export async function getBooks(req: Request, res: Response): Promise<void> {
  const books = await BookModel.find().sort({ createdAt: -1 });
  res.json(books);
}

// READ one
export async function getBook(req: IdRequest, res: Response): Promise<void> {
  const book = await BookModel.findById(req.params.id);
  if (!book) return sendNotFound(res);
  res.json(book);
}

// UPDATE: only the fields that were sent change
export async function updateBook(req: IdRequest, res: Response): Promise<void> {
  const changes = pickBookFields(req.body);
  if (Object.keys(changes).length === 0) {
    res.status(400).json({ error: "Send title, author, year or read to update" });
    return;
  }
  const book = await BookModel.findById(req.params.id);
  if (!book) return sendNotFound(res);
  book.set(changes);
  await book.save();
  res.json(book);
}

// DELETE
export async function deleteBook(req: IdRequest, res: Response): Promise<void> {
  const book = await BookModel.findByIdAndDelete(req.params.id);
  if (!book) return sendNotFound(res);
  res.status(204).end();
}
