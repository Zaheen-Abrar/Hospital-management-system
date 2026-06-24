import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PatientModule } from './patient/patient.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './patient/patient.entity';

@Module({
   imports: [PatientModule, TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',          
  port: 5432,
  username: 'postgres',
  password: 'apwproject',
  database: 'hospitalDB',     
  autoLoadEntities: true,
  synchronize: true,
  logging: true,
})],

  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
