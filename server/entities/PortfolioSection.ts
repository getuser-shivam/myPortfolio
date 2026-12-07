import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

export interface SectionContent {
  description: string;
  items: Array<{
    title?: string;
    subtitle?: string;
    description?: string;
    date?: string;
    link?: string;
    image?: string;
    tags?: string[];
    [key: string]: any;
  }>;
  metadata?: {
    layout?: string;
    style?: string;
    [key: string]: any;
  };
}

@Entity({ name: "portfolio_sections" })
export class PortfolioSection {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true, length: 100 })
  sectionKey!: string;

  @Column({ type: "varchar", length: 255 })
  title!: string;

  @Column({
    type: "text",
    transformer: {
      to: (value: SectionContent) => JSON.stringify(value),
      from: (value: string) => JSON.parse(value) as SectionContent
    }
  })
  content!: SectionContent;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;

  @Column({ type: "int", default: 0 })
  sortOrder!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
} 