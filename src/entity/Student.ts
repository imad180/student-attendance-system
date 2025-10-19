import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Attendance } from "./Attendance";

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  rollNumber!: string;

  @Column()
  department!: string;

  @Column()
  semester!: string;

  @Column()
  email!: string;

  @OneToMany(() => Attendance, (attendance) => attendance.student)
  attendances!: Attendance[];
}
