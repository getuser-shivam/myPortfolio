import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity({ name: "contact_submissions" })
export class ContactSubmission {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100 })
  name!: string;

  @Column({ type: "varchar", length: 255 })
  email!: string;

  @Column({ type: "text" })
  message!: string;

  @Column({ type: "varchar", length: 50, default: "pending" })
  status!: string;

  @Column({ type: "boolean", default: false })
  isRead!: boolean;

  @Column({ type: "boolean", default: false })
  isArchived!: boolean;

  @Column({ type: "text", nullable: true })
  notes!: string | null;

  @CreateDateColumn()
  submittedAt!: Date;

  @Column({ type: "datetime", nullable: true })
  respondedAt!: Date | null;
} 