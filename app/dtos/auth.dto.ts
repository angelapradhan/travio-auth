import "reflect-metadata";
import {
  IsBoolean,
  IsEmail,
  IsIn,
  IsNotEmpty,
  Matches,
  MinLength,
  Equals,
} from "class-validator";

export class LoginDto {
  @IsIn(["traveler", "admin"])
  role: "traveler" | "admin" = "traveler";

  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, { message: "Password must be at least 8 characters" })
  password!: string;

  @IsBoolean()
  rememberMe = false;
}

export class RegisterDto {
  @IsNotEmpty({ message: "Full name is required" })
  fullName!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "Country code is required" })
  countryCode = "+977";

  @Matches(/^[0-9]{7,15}$/, { message: "Enter a valid mobile number" })
  phone!: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, { message: "Password must be at least 8 characters" })
  @Matches(/^(?=.*[A-Za-z])(?=.*[\d\W]).{8,}$/, {
    message: "Use 8+ chars with letters and numbers or symbols",
  })
  password!: string;

  @Equals(true, { message: "You must agree to Terms and Privacy Policy" })
  acceptTerms!: boolean;
}