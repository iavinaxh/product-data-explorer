import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class ScrapeJob {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  targetUrl: string;

  @Column()
  targetType: 'NAVIGATION' | 'CATEGORY' | 'PRODUCT';

  @Column()
  status: 'PENDING' | 'RUNNING' | 'DONE' | 'FAILED';

  @Column({ type: 'timestamptz', nullable: true })
  startedAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  finishedAt: Date;

  @Column('text', { nullable: true })
  errorLog: string;
}
