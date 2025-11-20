// src/roles/roles.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;              // 👈 IMPORTANTE: name, NO role_name

  @Column({ nullable: true })
  description: string;
}

