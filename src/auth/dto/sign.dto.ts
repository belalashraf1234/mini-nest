import { Role } from '@prisma/client';
import { IsEmail, IsEnum, IsNotEmpty, MinLength } from 'class-validator';

export class SignDto{
   
    @IsEmail()
    email:string

    @IsNotEmpty()
  name: string;

  @MinLength(6)
  password: string;

  @IsEnum(Role,{ message: 'Role must be admin, user, or manager' })
  role:Role

}