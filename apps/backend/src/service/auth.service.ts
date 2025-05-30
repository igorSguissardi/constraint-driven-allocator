// backend/src/modules/auth/auth.service.ts

import { Injectable, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "./users";
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from "src/dto/user/create-user.dto";

@Injectable()
export class AuthService {
  saltOrRounds: number = 10;

  constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async signIn(email: string, password: string) {
    
    const user = await this.usersService.findOneBy(email); 
    if (!user || !user.password) {
      throw new UnauthorizedException();
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async signUp(payload: CreateUserDto) {
    const hashPass = await bcrypt.hash(payload.password, this.saltOrRounds);
    const data = {
      ...payload,
      password: hashPass
    };
    const user = await this.usersService.create(data);
    return user;
  }
}