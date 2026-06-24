import {
  IsNotEmpty,
  IsEmail,
  IsNumber,
  IsOptional,
  Matches,
  IsString,
} from 'class-validator';
import { Type } from 'class-transformer';

export class PatientDTO {

  @IsString()
  @IsNotEmpty()
  @Matches(/^[A-Za-z\s]+$/, {
    message: 'Name must contain only alphabets',
  })
  name!: string;

  @Type(() => Number)
  @IsNumber()
  age!: number;

  @IsNotEmpty()
  gender!: string;

  @IsNotEmpty()
  @IsEmail({}, { message: 'provide valid email' })
  @Matches(/^[^\s@]+@[^\s@]+\.xyz$/, {
    message: 'Email must be valid and end with .xyz domain',
  })
  email!: string;

  @IsNotEmpty()
  phone!: string;

  @IsOptional()
  @IsString()
  address!: string;

  @IsNotEmpty()
  @Matches(/^\d{10,17}$/, {
    message: 'Invalid NID number format',
  })
  nidNumber!: string;

  @IsOptional()
  nidImage!: any;
  
  @IsNotEmpty()
  @IsString()
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, {
    message: 'Password must be at least 8 characters long and contain both letters and numbers',
  })
  password!: string;

  
  @IsOptional()
  @IsString()
  bloodGroup?: string;

 
  @IsOptional()
  @IsString()
  allergies?: string;
}