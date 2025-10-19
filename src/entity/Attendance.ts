import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from "typeorm";
import { Student } from "./Student";

@Entity()
export class Attendance {
  @PrimaryGeneratedColumn()
  id!: number;   

  @ManyToOne(() => Student, (student) => student.attendances)
  student!: Student;  

  @Column()
  status!: string;    

  @Column()
  date!: Date;      
}
