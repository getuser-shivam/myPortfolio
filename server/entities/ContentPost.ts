import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "content_posts" })
export class ContentPost {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  title!: string;

  @Column({ type: "varchar", length: 100, unique: true })
  slug!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  excerpt!: string | null;

  @Column({ type: "varchar", length: 500, nullable: true })
  featuredImage!: string | null;

  @Column({ type: "varchar", length: 50, default: "draft" })
  status!: string;

  @Column({ type: "varchar", length: 50, default: "post" })
  type!: string;

  @Column({ type: "text", nullable: true })
  tags!: string | null;

  @Column({ type: "text", nullable: true })
  metadata!: string | null;

  @Column({ type: "boolean", default: false })
  isPublished!: boolean;

  @Column({ type: "boolean", default: false })
  isFeatured!: boolean;

  @Column({ type: "int", default: 0 })
  viewCount!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @Column({ type: "datetime", nullable: true })
  publishedAt!: Date | null;
}