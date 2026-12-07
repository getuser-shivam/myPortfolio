import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
  [key: string]: string;
}

export interface ThemeFonts {
  heading: string;
  body: string;
  code?: string;
  [key: string]: string | undefined;
}

export interface ThemeAnimations {
  transition: string;
  hover?: string;
  active?: string;
  [key: string]: string | undefined;
}

@Entity({ name: "themes" })
export class Theme {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true, length: 100 })
  name!: string;

  @Column({ type: "varchar", length: 100 })
  displayName!: string;

  @Column({
    type: "text",
    transformer: {
      to: (value: ThemeColors) => JSON.stringify(value),
      from: (value: string) => JSON.parse(value) as ThemeColors
    }
  })
  colors!: ThemeColors;

  @Column({
    type: "text",
    nullable: true,
    transformer: {
      to: (value: ThemeFonts | null) => value ? JSON.stringify(value) : null,
      from: (value: string | null) => value ? JSON.parse(value) as ThemeFonts : null
    }
  })
  fonts!: ThemeFonts | null;

  @Column({
    type: "text",
    nullable: true,
    transformer: {
      to: (value: ThemeAnimations | null) => value ? JSON.stringify(value) : null,
      from: (value: string | null) => value ? JSON.parse(value) as ThemeAnimations : null
    }
  })
  animations!: ThemeAnimations | null;

  @Column({
    type: "boolean",
    default: false
  })
  isActive!: boolean;

  @Column({
    type: "boolean",
    default: false
  })
  isDefault!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
} 