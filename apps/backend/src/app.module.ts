import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users.module';
import { EnginesModule } from './modules/engines.module';
import { DisplacementsModule } from './modules/displacements.module';
import { PowersModule } from './modules/powers.module';
import { ExchangesModule } from './modules/exchanges.module';
import { EmissionsModule } from './modules/emissions.module';
import { TestsModule } from './modules/tests.module';
import { ProjectsModule } from './modules/projects.module';
import { RequestAreasModule } from './modules/request-areas.module';
import { DocsController } from './controller/docs.controller';
import { AuthModule } from './modules/auth.module';
import { Users } from './models/entities/Users';
import { Displacements } from './models/entities/Displacements';
import { Emissions } from './models/entities/Emissions';
import { Engines } from './models/entities/Engines';
import { Exchanges } from './models/entities/Exchanges';
import { Powers } from './models/entities/Powers';
import { Projects } from './models/entities/Projects';
import { Requests } from './models/entities/Requests';
import { RequestAreas } from './models/entities/RequestAreas';
import { Cars } from './models/entities/Cars';
import { Tests } from './models/entities/Tests';
import { TestsCar } from './models/entities/TestsCar';
import { ProjectsDisplacements } from './models/entities/ProjectsDisplacements';
import { ProjectsEmissions } from './models/entities/ProjectsEmissions';
import { ProjectsEngines } from './models/entities/ProjectsEngines';
import { ProjectsExchanges } from './models/entities/ProjectsExchanges';
import { ProjectsPowers } from './models/entities/ProjectsPowers';
import { RequestsModule } from './modules/requests.module';
import { CarsModule } from './modules/cars.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
      envFilePath: '.env', 
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.host,
      port: Number(process.env.port),
      // username: 'db_volks_project_user', 
      username: process.env.nomedouser,
      password: process.env.password,
      database: process.env.database,
      entities: [
        Users, 
        Displacements, 
        Emissions, 
        Engines, 
        Exchanges, 
        Powers, 
        Projects, 
        Requests, 
        RequestAreas,
        Cars,
        Tests,
        TestsCar,
        ProjectsDisplacements,
        ProjectsEmissions,
        ProjectsEngines,
        ProjectsExchanges,
        ProjectsPowers
      ],
      synchronize: false, // Changed to false to prevent recreation of existing tables
      ssl: {
        rejectUnauthorized: false,
      },
    }),
    UsersModule,
    EnginesModule,
    DisplacementsModule,
    PowersModule,
    ExchangesModule,
    EmissionsModule,
    TestsModule,
    ProjectsModule,
    RequestAreasModule,
    RequestsModule,
    CarsModule,
    AuthModule,
  ],
  controllers: [AppController, DocsController],
  providers: [AppService],
})
export class AppModule {}