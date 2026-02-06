import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Post()
    async create(@Body() dto: CreateUserDto){
        console.log(dto);
        return this.usersService.createUser(dto);
    }

    @UseGuards(JwtGuard)
    @Get()
    async findAll(){
        return this.usersService.getUsers();
    }

    @Roles('ADMIN')
    @UseGuards(JwtGuard, RolesGuard)
    @Get('admin')
    getAdminOnlyData() {
        console.log('Admin access granted');
        return 'Only admin can see this';
    }

    // @Put(':id')
    // async update(@Body() dto: UpdateUserDto, @Param('id', ParseIntPipe) id: number){
    //     return this.usersService.updateUser(id, dto);
    // }

    // @Delete(':id')
    // @HttpCode(HttpStatus.NO_CONTENT)
    // async delete(@Param('id', ParseIntPipe) id: number){
    //     return this.usersService.deleteUser(id);
    // }
}
