import { model, Schema } from "mongoose";

export interface Book {
  title: string;
  author: string;
  year?: number;
  read: boolean;
}

// The schema is the set of rules every book must follow.
// Mongoose checks them each time a book is saved.
const bookSchema = new Schema<Book>(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    year: { type: Number, min: 0 },
    read: { type: Boolean, required: true, default: false },
  },
  // timestamps adds createdAt and updatedAt. versionKey: false leaves out __v.
  { timestamps: true, versionKey: false },
);

// Books are stored in a collection named "books"
export const BookModel = model<Book>("Book", bookSchema);
