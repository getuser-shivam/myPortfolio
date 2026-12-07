import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn } from "typeorm";

type SettingValue = string | number | boolean | object | null;

@Entity({ name: "site_settings" })
export class SiteSettings {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 100, unique: true })
  key!: string;

  @Column({
    type: "text",
    nullable: true,
    transformer: {
      to: (value: SettingValue) => value !== null ? JSON.stringify(value) : null,
      from: (value: string | null) => {
        if (value === null) return null;
        try {
          return JSON.parse(value);
        } catch {
          return value; // If not JSON, return as plain string
        }
      }
    }
  })
  value!: SettingValue;

  @Column({ type: "varchar", length: 255, nullable: true })
  description!: string | null;

  @Column({ type: "varchar", length: 50, default: "general" })
  category!: string;

  @Column({ type: "boolean", default: false })
  isPublic!: boolean;

  @Column({ type: "boolean", default: false })
  isRequired!: boolean;

  @UpdateDateColumn()
  lastUpdated!: Date;
} 