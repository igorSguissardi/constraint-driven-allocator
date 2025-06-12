import { JwtModule } from '@nestjs/jwt';
import { Module } from '@nestjs/common';
import { AuthController } from '../controller/auth';
import { AuthService } from '../service/auth.service';
import { UsersService } from '../service/users';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from '../models/entities/Users';
import { RequestAreas } from '../models/entities/RequestAreas';
import { ProtectedController } from '../controller/protected';
import { JwtAuthGuard } from './jwt-auth.guard';
import { JwtStrategy } from './auth.service';

@Module({
  imports: [
    JwtModule.register({
      secret: 'SUA_CHAVE_SECRETA_AQUI',
      signOptions: { expiresIn: '1d' },
    }),
    TypeOrmModule.forFeature([Users, RequestAreas]),
    // ...outros imports...
  ],
  controllers: [AuthController, ProtectedController],
  providers: [AuthService, UsersService, JwtAuthGuard, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}