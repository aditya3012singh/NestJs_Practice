import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class UsersService {
    // private users: Array<CreateUserDto & { id: number }> = [];

    constructor(private prisma: PrismaService) {}

    // createUser(dto : CreateUserDto){
    //     return this.prisma.user.create({
    //         data: dto
    //     })
    // }

    // async getUsers() {
    //     return this.prisma.user.findMany();
    // }

    // async updateUser(id: number, dto: UpdateUserDto) {
    //     const user = await this.prisma.user.findUnique({ where: { id } });

    //     if (!user) {
    //     throw new NotFoundException('User not found');
    //     }

    //     return this.prisma.user.update({
    //     where: { id },
    //     data: dto,
    //     });
    // }

    // async deleteUser(id: number) {
    //     const user = await this.prisma.user.findUnique({ where: { id } });

    //     if (!user) {
    //     throw new NotFoundException('User not found');
    //     }

    //     await this.prisma.user.delete({ where: { id } });
    // }

    async createUser(data: CreateUserDto) {
        const hashed = await bcrypt.hash(data.password, 10);

        return this.prisma.user.create({ 
            data: { ...data, password: hashed } 
        });
    }

    getUsers() {
        return this.prisma.user.findMany();
    }
}
