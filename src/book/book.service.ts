import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Book } from './schemas/book.schema';
import * as mongoose from 'mongoose';
import { CreateBookDto } from './dto/create.book';
import { UpdateBookDto } from './dto/update.book';
import type { Query as ExpressQuery } from 'express-serve-static-core';
import { User } from '../auth/schemas/user.schemas';

interface BookQuery {
  keyword?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class BookService {
  constructor(
    @InjectModel(Book.name)
    private readonly bookModel: mongoose.Model<Book>,
  ) {}
  async createBook(book: CreateBookDto, user: User): Promise<Book> {
    const data = Object.assign(book, { user: user._id });
    const createdBook = await this.bookModel.create(data);
    return createdBook;
  }

  async findAll(query: ExpressQuery): Promise<Book[]> {
    const bookQuery = query as BookQuery;
    const page = bookQuery.page || 1;
    const limit = bookQuery.limit || 10;
    const skip = (page - 1) * limit;

    const keyword = bookQuery.keyword
      ? {
          title: {
            $regex: bookQuery.keyword,
            $options: 'i',
          },
        }
      : {};
    const res = await this.bookModel
      .find({ ...keyword })
      .skip(skip)
      .limit(limit);
    return res;
  }

  async findById(id: string): Promise<Book> {
    if (!mongoose.isValidObjectId(id)) {
      throw new BadRequestException('Invalid book ID');
    }
    const book = await this.bookModel.findById(id);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return book;
  }
  async updateById(id: string, book: UpdateBookDto): Promise<Book> {
    const res = await this.bookModel.findByIdAndUpdate(id, book, {
      new: true,
      runValidators: true,
    });
    if (!res) {
      throw new NotFoundException('Book not found');
    }
    return res;
  }
  async deleteById(id: string): Promise<Book> {
    const res = await this.bookModel.findByIdAndDelete(id);
    if (!res) {
      throw new NotFoundException('Book not found');
    }
    return res;
  }
}
