import { Allow, IsEmail, IsNotEmpty,  IsOptional, IsPositive, IsStrongPassword, Length, Min, ValidateIf } from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { IsMatch } from '../../../common/decorator/match.decorator.js';


export class SignupQueryDto {
  @Type(() => Number)
  @Min(1)
  @IsPositive()
  @IsOptional()
  page?: number;

  @Type(() => Number)
  @Min(1)
  @IsPositive()
  @IsOptional()
  limit?: number;
}
export class LoginDto {
  @IsEmail()
  email: string;

  @IsStrongPassword({ minUppercase: 1 }, { message: "password not strong enough!" })
  password: string;
}

export class SignupDto extends LoginDto {
  @IsNotEmpty()
  @Length(5, 52, { message: "username length must be greater than 5 and less than 53" })
  username: string;

  @ValidateIf((value) => {
    return value.password
  })
  @IsMatch("password")
  confirmPassword: string
    @IsOptional()
  phone?: string;
}
