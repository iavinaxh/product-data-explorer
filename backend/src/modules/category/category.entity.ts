import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  Index,
} from 'typeorm';
import { Navigation } from '../navigation/navigation.entity';

@Entity()
@Index(['slug'], { unique: true })
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  slug: string;

  @ManyToOne(() => Navigation)
  navigation: Navigation;

  @ManyToOne(() => Category, c => c.children, { nullable: true })
  parent: Category;

  @OneToMany(() => Category, c => c.parent)
  children: Category[];

  @Column({ default: 0 })
  productCount: number;

  @Column({ type: 'timestamptz', nullable: true })
  lastScrapedAt: Date;
}
