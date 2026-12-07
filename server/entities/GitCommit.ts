import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "git_commits" })
export class GitCommit {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 40, unique: true })
  hash!: string;

  @Column({ type: "varchar", length: 255 })
  message!: string;

  @Column({ type: "varchar", length: 100 })
  author!: string;

  @Column({ type: "varchar", length: 100 })
  branch!: string;

  @Column({ type: "text", nullable: true })
  diff!: string | null;

  @Column({ type: "boolean", default: false })
  isDeployed!: boolean;

  @Column({ type: "datetime" })
  committedAt!: Date;

  @Column({ type: "datetime", nullable: true })
  deployedAt!: Date | null;
} 