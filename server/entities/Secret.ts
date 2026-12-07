import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from "typeorm";

@Entity({ name: "secrets" })
export class Secret {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100, unique: true })
  key!: string;

  @Column({ type: "text", nullable: true })
  value!: string | null; // Encrypted value

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ type: "varchar", length: 50, default: "general" })
  category!: string;

  @Column({ type: "boolean", default: false })
  isRequired!: boolean;

  @Column({ type: "boolean", default: false })
  isConfigured!: boolean;

  @UpdateDateColumn()
  lastUpdated!: Date;

  // TODO: Add reference to User entity for updatedBy column if needed
  // @Column({ type: "int", nullable: true })
  // updatedBy!: number | null;
} 