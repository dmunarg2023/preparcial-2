// src/roles/roles.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Role } from './roles.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
  ) {}

  findAll() {
    return this.roleRepo.find();
  }

  async findByNames(names: string[]): Promise<Role[]> {
    return this.roleRepo.find({
      where: { name: In(names) },
    });
  }

  async create(data: { name: string; description?: string }) {
    const exists = await this.roleRepo.findOne({ where: { name: data.name } });
    if (exists) {
      return exists; 
    }
    const role = this.roleRepo.create(data);
    return this.roleRepo.save(role);
  }
}
