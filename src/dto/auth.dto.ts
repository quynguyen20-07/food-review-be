import { IsEmail, IsString, MinLength } from 'class-validator';

import { IsOptional } from 'class-validator';
import { IsEmailOrPhone } from 'src/decorator';


export class RegisterDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEmailOrPhone({
    message: 'Phone or email is required',
  })
  emailOrPhoneCheck: string;
}
