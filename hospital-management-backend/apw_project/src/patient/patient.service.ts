import {
  Injectable,
  NotFoundException,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { PatientDTO } from './patient.dto';
import { Patient } from './patient.entity';
import { MedicalRecord } from './medical-record.entity';
import { Appointment } from './appointment.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient)
    private readonly patientRepository: Repository<Patient>,
    
    @InjectRepository(MedicalRecord)
    private readonly recordRepository: Repository<MedicalRecord>,
    
    @InjectRepository(Appointment)
    private readonly appointmentRepository: Repository<Appointment>,
    private readonly jwtService: JwtService,
  ) {}

  // Create new patient
  async create(dto: PatientDTO, nidImage: string): Promise<Patient> {
    const existing = await this.patientRepository.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('Email already exists'); 
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    const newPatient = this.patientRepository.create({
      ...dto,
      password: hashedPassword,
      nidImage: nidImage,
    });

    return await this.patientRepository.save(newPatient);
  }

 
  async findAll(search?: string): Promise<Patient[]> {
    if (search) {
      return await this.patientRepository.find({
        where: { name: Like(`%${search}%`) },
      });
    }
    return await this.patientRepository.find();
  }

  
  async findAllAppointments(search?: string): Promise<Appointment[]> {
    if (search) {
      return await this.appointmentRepository.find({
        where: [
          { doctorName: Like(`%${search}%`) },
          { appointmentDate: Like(`%${search}%`) }
        ]
      });
    }
    return await this.appointmentRepository.find();
  }

  // Find single patient by ID
  async findOne(id: number): Promise<Patient> {
    const patient = await this.patientRepository.findOne({ 
      where: { id },
      relations: ['medicalRecord', 'appointments'] 
    });

    if (!patient) {
      throw new NotFoundException(`Patient with ID ${id} not found`);
    }
    return patient;
  }


  async update(id: number, dto: PatientDTO): Promise<Patient> {
    const patient = await this.findOne(id);
    
    if (dto.password) {
      const salt = await bcrypt.genSalt();
      dto.password = await bcrypt.hash(dto.password, salt);
    }

  
    const { bloodGroup, allergies, ...patientData } = dto as any;

   
    if (bloodGroup !== undefined || allergies !== undefined) {
      if (!patient.medicalRecord) {
        const newRecord = this.recordRepository.create({
          bloodGroup: bloodGroup || 'Unknown',
          allergies: allergies || null,
        });
        patient.medicalRecord = await this.recordRepository.save(newRecord);
      } else {
        await this.recordRepository.update(patient.medicalRecord.id, {
          ...(bloodGroup !== undefined && { bloodGroup }),
          ...(allergies !== undefined && { allergies }),
        });
      }
    }

    Object.assign(patient, patientData);
    
    delete (patient as any).medicalRecord;

    await this.patientRepository.save(patient);
    return this.findOne(id);
  }

  async partialUpdate(id: number, dto: Partial<PatientDTO>) {
    const patient = await this.patientRepository.findOne({
      where: { id },
      relations: ['medicalRecord'] 
    });

    if (!patient) throw new NotFoundException('Patient not found');

    const { bloodGroup, allergies, ...patientData } = dto as any;

    if (bloodGroup !== undefined || allergies !== undefined) {
      if (!patient.medicalRecord) {
        const newRecord = this.recordRepository.create({
          bloodGroup: bloodGroup || 'Unknown',
          allergies: allergies || null,
          patient: patient 
        });
        patient.medicalRecord = await this.recordRepository.save(newRecord);
      } else {
        await this.recordRepository.update(patient.medicalRecord.id, {
          ...(bloodGroup !== undefined && { bloodGroup }),
          ...(allergies !== undefined && { allergies }),
        });
      }
    }

    const updatedPatient = this.patientRepository.merge(patient, patientData);

    delete (updatedPatient as any).medicalRecord;

    await this.patientRepository.save(updatedPatient);
    return this.findOne(id);
  }

  
  async remove(id: number): Promise<{ message: string }> {
    const patient = await this.findOne(id);
    await this.patientRepository.remove(patient);
    return { message: `Patient ${id} deleted successfully` };
  }

  // Find patients matching an age
  async findByAge(age: number): Promise<Patient[]> {
    const patients = await this.patientRepository.find({ where: { age } });
    if (patients.length === 0) throw new NotFoundException('No patients of this age');
    return patients;
  }

  async addMedicalRecord(patientId: number, data: any): Promise<Patient> {
    const patient = await this.findOne(patientId);

    if (patient.medicalRecord) {
      if (data.bloodGroup !== undefined) patient.medicalRecord.bloodGroup = data.bloodGroup;
      if (data.allergies !== undefined) patient.medicalRecord.allergies = data.allergies;
      
      await this.recordRepository.save(patient.medicalRecord);
    } else {
      const newRecord = this.recordRepository.create({
        bloodGroup: data.bloodGroup || 'Unknown',
        allergies: data.allergies || null,
        patient: patient
      });
      
      patient.medicalRecord = await this.recordRepository.save(newRecord);
    }
    
    delete (patient as any).medicalRecord;
    return await this.patientRepository.save(patient);
  }

  // Schedule new appointment
  async addAppointment(patientId: number, data: any): Promise<Appointment> {
    const patient = await this.findOne(patientId);
    const { appointments, medicalRecord, ...patientData } = patient;

    const newAppointment: Appointment = this.appointmentRepository.create({
      doctorName: data.doctorName,
      appointmentDate: data.appointmentDate,
      patient: patientData as Patient, 
    });

    return await this.appointmentRepository.save<Appointment>(newAppointment);
  }

  // Count total patients
  async count(): Promise<{ total: number }> {
    const total = await this.patientRepository.count();
    return { total };
  }

  // Patient login validation
  async signIn(email: string, pass: string): Promise<{ access_token: string; id: number; name: string}> {
    const patient = await this.patientRepository.findOne({ where: { email } });
    
    if (!patient) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(pass, patient.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: patient.id, email: patient.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
      id: patient.id,   
      name: patient.name 
    };
  }
  
  // Delete medical record with security check
  async deleteMedicalRecord(id: number, passwordEntered: string) {
    const patient = await this.findOne(id); 
    
    const isMatch = await bcrypt.compare(passwordEntered, patient.password); 
    if (!isMatch) {
      throw new UnauthorizedException('Incorrect password! Operation rejected.');
    }

    if (patient.medicalRecord) {
      await this.recordRepository.remove(patient.medicalRecord);
    }
    
    return { success: true, message: 'Medical record history cleared' };
  }

  // Delete appointment by doctor name from dashboard
  async deleteAppointmentByDoctor(patientId: number, doctorName: string) {
    const appointment = await this.appointmentRepository.findOne({
      where: {
        doctorName: doctorName,
        patient: { id: patientId }
      }
    });

    if (!appointment) {
      throw new NotFoundException(`No appointment found with Dr. ${doctorName}`);
    }

    await this.appointmentRepository.remove(appointment);
    return { success: true, message: 'Appointment successfully canceled' };
  }

  // Delete specific appointment by ID with security check
  async deleteAppointment(id: number, apptId: number, passwordEntered: string) {
    const patient = await this.findOne(id);
    
    const isMatch = await bcrypt.compare(passwordEntered, patient.password);
    if (!isMatch) {
      throw new UnauthorizedException('Incorrect password! Operation rejected.');
    }

    const deleteResult = await this.appointmentRepository.delete(apptId);
    if (deleteResult.affected === 0) {
      throw new NotFoundException(`Appointment with ID ${apptId} not found`);
    }

    return { success: true, message: 'Appointment successfully canceled' };
  }
}