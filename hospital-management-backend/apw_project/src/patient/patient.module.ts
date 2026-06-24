import { Module } from '@nestjs/common';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import { Patient } from './patient.entity';
import {TypeOrmModule } from "@nestjs/typeorm";
import { MedicalRecord } from './medical-record.entity'; 
import { Appointment } from './appointment.entity';
import { JwtStrategy } from './jwt.strategy';
import { JwtModule } from '@nestjs/jwt'; 
import { PassportModule } from '@nestjs/passport';
import { Doctor } from './doctor.entity';  
import { Product } from './product.entity';
@Module({
  imports: [ TypeOrmModule.forFeature([Patient,MedicalRecord, Appointment,Doctor,Product]), 
  PassportModule,
JwtModule.register({
       global: true,
      secret: 'MyVerySecretPatientAppKey2026',
      signOptions: { expiresIn: '1h' }, 
    }),],
  controllers: [PatientController],
  providers: [PatientService,JwtStrategy],
})
export class PatientModule {}