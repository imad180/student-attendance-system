import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Teacher } from "./Teacher";
import { Attendance } from "./Attendance";

@Entity()
export class Subject {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    subjectName: string;

    @ManyToOne(() => Teacher, teacher => teacher.subjects)
    teacher: Teacher;

    @OneToMany(() => Attendance, attendance => attendance.subject)
    attendances: Attendance[];
}
