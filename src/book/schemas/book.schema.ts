import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Category } from '../enums/category.enum';
import { User } from '../../auth/schemas/user.schemas';
import mongoose from 'mongoose';

@Schema({
  timestamps: true,
})
export class Book {
  @Prop()
  title: string;
  @Prop()
  author: string;
  @Prop()
  description: string;
  @Prop()
  price: number;
  @Prop()
  category: Category;
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  user: User;
}

export const BookSchema = SchemaFactory.createForClass(Book);
