import { JwtModule } from '@nestjs/jwt';
import { Module } from '@nestjs/common';
import { AuthController } from '../controller/auth';
import { AuthService } from '../service/auth.service';
import { UsersService } from '../service/users';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from '../models/entities/Users';

@Module({
  imports: [
    JwtModule.register({
      secret: 'SUA_CHAVE_SECRETA_AQUI',
      signOptions: { expiresIn: '1d' },
    }),
    TypeOrmModule.forFeature([Users]),
    // ...outros imports...
  ],
  controllers: [AuthController],
  providers: [AuthService, UsersService],
  exports: [AuthService],
})
export class AuthModule {}