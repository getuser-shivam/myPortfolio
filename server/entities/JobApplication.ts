import { Entity, PrimaryColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "job_applications" })
export class JobApplication {
  @PrimaryColumn({ type: "varchar", length: 128 })
  id!: string;

  @Column({ type: "varchar", length: 255 })
  title!: string;

  @Column({ type: "varchar", length: 255 })
  company!: string;

  @Column({ type: "varchar", length: 255, default: "Remote" })
  location!: string;

  @Column({ type: "varchar", length: 128, default: "Competitive / Market Rate" })
  salary!: string;

  @Column({ type: "integer", default: 90 })
  matchScore!: number;

  @Column({ type: "boolean", default: true })
  easyApply!: boolean;

  @Column({ type: "varchar", length: 64, default: "Applied" })
  status!: string; // 'Applied' | 'Under Review' | 'Interview Scheduled' | 'Offer' | 'Rejected' | 'Archived'

  @Column({ type: "varchar", length: 64 })
  appliedDate!: string;

  @Column({ type: "varchar", length: 64, nullable: true })
  lastReconciledDate!: string;

  @Column({ type: "varchar", length: 512, default: "" })
  jobUrl!: string;

  @Column({ type: "text", default: "" })
  reconcileNotes!: string;

  @Column({ type: "varchar", length: 128, default: "Auto Engine" })
  source!: string;

  @Column({ type: "text", nullable: true })
  coverLetter!: string;

  @Column({ type: "text", default: "{}" })
  screeningAnswers!: string; // JSON string

  @Column({ type: "text", default: "[]" })
  tags!: string; // JSON string

  @Column({ type: "text", default: "" })
  descriptionSnippet!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
