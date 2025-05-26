import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../modules/jwt-auth.guard';

@Controller('api')
export class ProtectedController {
  @UseGuards(JwtAuthGuard)
  @Get('protected')
  getProtected(@Req() req) {
    return { message: 'Token válido!', user: req.user };
  }
}
