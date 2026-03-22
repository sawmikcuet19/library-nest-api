import { Category } from '../enums/category.enum';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  IsEnum,
  IsEmpty,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  readonly title: string;

  @IsString()
  @IsNotEmpty({ message: 'Author is required' })
  readonly author: string;

  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  readonly description: string;

  @IsNumber()
  @Min(0, { message: 'Price must be at least 0' })
  readonly price: number;

  @IsNotEmpty()
  @IsEnum(Category, { message: 'Category must be a valid enum value' })
  readonly category: Category;
  @IsEmpty({ message: 'User ID is not allowed' })
  readonly userId: string;
}
