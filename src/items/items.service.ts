import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class ItemsService {
  constructor(private readonly db: PrismaService){}
  async create(createItemDto: CreateItemDto) {
    return await this.db.item.create({data: createItemDto});
  }

  async findAll() {
    return await this.db.item.findMany();
  }

  async findOne(id: number) {
    return await this.db.item.findUnique({where: {id: id}});
  }

  async update(id: number, updateItemDto: UpdateItemDto) {
    return await this.db.item.update({data: updateItemDto, where: {id: id}});
  }

  async remove(id: number) {
    return await this.db.item.delete({where: {id: id}});
  }
}
