import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions } from 'typeorm';
import { User, UserRole } from './user.entity';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll(options?: FindManyOptions<User>): Promise<Partial<User>[]> {
    return this.usersRepository.find({
      relations: ['cuadrilla'],
      select: ['id', 'name', 'email', 'role', 'cuadrillaId'], 
      ...options,
    });
  }

  async findOne(id: string): Promise<Partial<User>> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['cuadrilla'],
      select: ['id', 'name', 'email', 'role', 'cuadrillaId'], 
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    return user;
  }

  async findByEmail(email: string, includePassword = false): Promise<User | null> {
    const query = this.usersRepository.createQueryBuilder('user')
      .leftJoinAndSelect('user.cuadrilla', 'cuadrilla')
      .where('user.email = :email', { email })
      .addSelect('user.role'); 

    if (includePassword) {
      query.addSelect('user.password');
    }

    return await query.getOne();
  }

  async create(createUserDto: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    cuadrillaId?: string;
  }): Promise<User> {
    const existingUser = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new ConflictException('Email ya registrado');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 12);

    const user = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    return await this.usersRepository.save(user); 
  }

  async updatePassword(id: string, password: string): Promise<User> {
    const user = await this.findOne(id);

    if (!password || password.length < 6) {
      throw new BadRequestException('Contraseña muy corta (mínimo 6 caracteres)');
    }

    user.password = await bcrypt.hash(password, 12);
    return await this.usersRepository.save(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);

    if (updateUserDto.name) user.name = updateUserDto.name;
    if (updateUserDto.role) user.role = updateUserDto.role;
    if (updateUserDto.cuadrillaId !== undefined) {
      user.cuadrillaId = updateUserDto.cuadrillaId || null;
    }

    return await this.usersRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.delete(user);
  }

  async validateUser(email: string, password: string): Promise<Omit<User, 'password'> | null> {
    const user = await this.findByEmail(email, true);
    if (user && await bcrypt.compare(password, user.password)) {
      const { password: _, ...result } = user;
      return result;
    }
    return null;
  }
}
