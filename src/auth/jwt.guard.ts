/*
https://docs.nestjs.com/guards#guards
*/

import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private jwt: JwtService) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // return true;

    const req= context.switchToHttp().getRequest();
    const auth = req.headers.authorization;

    if (!auth) throw new UnauthorizedException();

    const token= auth.split(' ')[1];

    // if(token !== 'valid_token') throw new UnauthorizedException();

    try{
      const decoded= this.jwt.verify(token);
      req.user= decoded;
      return true;
    }catch{
      throw new UnauthorizedException();
    }
  }
}
