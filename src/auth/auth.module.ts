import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { JwtGuard } from './jwt.guard';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'default_secret_key',
      signOptions: { expiresIn: '1d' },
    })
  ],
  providers: [AuthService, JwtGuard],
  exports: [JwtGuard, JwtModule],
  controllers: [AuthController]
})
export class AuthModule {}
