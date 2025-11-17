// users.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const user = this.usersRepository.create({ ...createUserDto, password: hashedPassword });
    return this.usersRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  // async findOneById(id: number): Promise<User> {
  //   return this.usersRepository.findOneBy({ id });
  // }

  // async findOneByEmail(email: string): Promise<User> {
  //   return this.usersRepository.findOneBy({ email });
  // }

  // async update(id: number, updateUserDto: any): Promise<User> {
  //   await this.usersRepository.update(id, updateUserDto);
  //   return this.findOneById(id);
  // }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }
}
