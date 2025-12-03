import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Login {
  @PrimaryGeneratedColumn('uuid')
  id: string;     

  @Column({ unique: true })
  username: string;         
    @Column()                   
    password: string;
    @Column({ default: true })
    isActive: boolean;
    @Column({unique: true  })
    passwordResetToken: string;
    // @CreateDateColumn()
    // createdAt: Date;
    // @UpdateDateColumn()
    // updatedAt: Date;
}