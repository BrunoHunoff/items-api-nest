import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly db: PrismaService) {}
  async create(createUserDto: CreateUserDto) {
    return await this.db.user.create({ data: createUserDto });;
  }

  async findAll() {
    return await this.db.user.findMany();
  }

  async findOne(id: number) {
    return await this.db.user.findUnique({where: {id}});
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    return await this.db.user.update({
      data: updateUserDto,
      where: { id },
    });
  }

  async remove(id: number) {
    return await this.db.user.delete({where: {id: id}});
  }
}
