import { Category } from '../enums/category.enum';
import {
  IsString,
  IsNumber,
  Min,
  IsEnum,
  IsOptional,
  IsEmpty,
} from 'class-validator';

export class UpdateBookDto {
  @IsString()
  @IsOptional()
  readonly title: string;

  @IsString()
  @IsOptional()
  readonly author: string;

  @IsString()
  @IsOptional()
  readonly description: string;

  @IsNumber()
  @Min(0, { message: 'Price must be at least 0' })
  @IsOptional()
  readonly price: number;

  @IsOptional()
  @IsEnum(Category, { message: 'Category must be a valid enum value' })
  readonly category: Category;

  @IsEmpty({ message: 'User ID is not allowed' })
  readonly userId: string;
}
