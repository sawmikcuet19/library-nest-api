import { IsString, IsNotEmpty, IsEmail, MinLength, IsOptional } from 'class-validator';

export class SignUpDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  readonly name: string;

  @IsEmail({}, { message: 'Email must be valid' })
  @IsNotEmpty({ message: 'Email is required' })
  readonly email: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @IsNotEmpty({ message: 'Password is required' })
  readonly password: string;
  @IsOptional()
  readonly role: string[];
}
