import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  BadRequestException,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Headers, 
  UnauthorizedException, 
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PatientService } from './patient.service';
import { PatientDTO } from './patient.dto';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MulterError } from 'multer';
import { AuthGuard } from '@nestjs/passport';

@Controller('patient')
@UsePipes(new ValidationPipe({ transform: true }))
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  // ==========================================
  // STATIC GET ROUTES (Must stay at the top!)
  // ==========================================

  @Get('filter/age')
  findByAge(@Query('age', ParseIntPipe) age: number) {
    return {
      data: this.patientService.findByAge(age),
    };
  }

  @Get('stats/count')
  count() {
    return this.patientService.count();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('profile/all')
  async findAll(@Query('search') search: string) {
    return { data: await this.patientService.findAll(search) };
  }

  // ==========================================
  // DYNAMIC PARAMETER ROUTES (:id)
  // ==========================================

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const patientData = await this.patientService.findOne(id);
    return {
      data: patientData,
    };
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('nidImage', {
      storage: diskStorage({
        destination: './images/nid',
        filename: (req, file, cb) => {
          const uniqueName = Date.now() + extname(file.originalname);
          cb(null, uniqueName);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (file.originalname.match(/\.(jpg|jpeg|png|webp)$/i)) {
          cb(null, true);
        } else {
          cb(
            new MulterError('LIMIT_UNEXPECTED_FILE', 'invalid image'),
            false,
          );
        }
      },
      limits: {
        fileSize: 2 * 1024 * 1024,
      },
    }),
  )
  create(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: PatientDTO,
  ) {
    if (!file) {
      throw new BadRequestException('NID image is required');
    }
    return {
      message: 'Patient created',
      data: this.patientService.create(dto, file.filename),
    };
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: PatientDTO,
  ) {
    return {
      message: 'Patient updated',
      data: this.patientService.update(id, dto),
    };
  }

  @Patch(':id')
  async partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<PatientDTO>,
  ) {
    const updatedPatient = await this.patientService.partialUpdate(id, dto);
    return {
      message: 'Patient and Medical Record updated',
      data: updatedPatient,
    };
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.patientService.remove(id);
  }

  // ==========================================
  // AUTHENTICATION WORKERS
  // ==========================================

  @Post('login')
  async login(@Body() body: any) {
    return await this.patientService.signIn(body.email, body.password);
  }

  @Post('signIn')
  async signIn(@Body() body: any) {
    return await this.patientService.signIn(body.email, body.password);
  }


  @Post(':id/medical-record')
  @UseGuards(AuthGuard('jwt'))
  async addMedicalRecord(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: any,
  ) {
    const result = await this.patientService.addMedicalRecord(id, data);
    return { message: 'Medical record added successfully', data: result };
  }

  @Patch(':id/medical-record')
  @UseGuards(AuthGuard('jwt'))
  async updateMedicalRecord(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: any,
  ) {
    const result = await this.patientService.addMedicalRecord(id, data);
    return { message: 'Medical record updated', data: result };
  }

  @Post(':id/appointment')
  @UseGuards(AuthGuard('jwt'))
  async addAppointment(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: any,
  ) {
    const result = await this.patientService.addAppointment(id, data);
    return {
      message: 'Appointment scheduled successfully',
      data: result,
    };
  }


  @Delete(':id/appointment')
  @UseGuards(AuthGuard('jwt'))
  async deleteAppointmentByDoctor(
    @Param('id', ParseIntPipe) id: number,
    @Body('doctorName') doctorName: string,
  ) {
    if (!doctorName) {
      throw new BadRequestException('Doctor name is required to cancel an appointment');
    }
    const result = await this.patientService.deleteAppointmentByDoctor(id, doctorName);
    return { message: 'Appointment deleted successfully', data: result };
  }

  @Delete(':id/medical-record')
  @UseGuards(AuthGuard('jwt'))
  async deleteMedicalRecord(
    @Param('id', ParseIntPipe) id: number,
    @Headers('x-confirm-password') password: string,
  ) {
    if (!password) {
      throw new BadRequestException('Password confirmation is required');
    }
    
    const result = await this.patientService.deleteMedicalRecord(id, password);
    return { message: 'Medical record deleted successfully', data: result };
  }

  @Delete(':id/appointment/:apptId')
  @UseGuards(AuthGuard('jwt'))
  async deleteAppointment(
    @Param('id', ParseIntPipe) id: number,
    @Param('apptId', ParseIntPipe) apptId: number,
    @Headers('x-confirm-password') password: string,
  ) {
    if (!password) {
      throw new BadRequestException('Password confirmation is required');
    }

    const result = await this.patientService.deleteAppointment(id, apptId, password);
    return { message: 'Appointment deleted successfully', data: result };
  }

  @Get('appointment')
async getAllAppointmentsForCatalog(@Query('search') search: string) {
  return this.patientService.findAllAppointments(search); 
}
}