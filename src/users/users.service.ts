import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async findByEmail(email: string) {
    return this.userRepo.findOne({
      where: { email },
      relations: ['roles'],
    });
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: ['roles'],
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findAll() {
    return this.userRepo.find();
  }

  async assignRoles(user: User, roles: any[]) {
    user.roles = roles;
    return this.userRepo.save(user);
  }

  async create(data: any) {
    const user = this.userRepo.create(data);
    return this.userRepo.save(user);
  }
}
