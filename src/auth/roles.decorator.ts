/*
https://docs.nestjs.com/openapi/decorators#decorators
*/

import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';

// export const Roles = createParamDecorator(
//   (data: unknown, ctx: ExecutionContext) => {
//     const request = ctx.switchToHttp().getRequest();
//     return request.user;
//   },
// );

export const Roles = (...roles: string[])=> SetMetadata('roles', roles);