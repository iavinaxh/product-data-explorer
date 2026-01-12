import { Entity, PrimaryGeneratedColumn, Column, Index, ManyToOne } from 'typeorm';
import { Category } from '../category/category.entity';

@Entity()
@Index(['sourceId'], { unique: true })
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sourceId: string;

  @Column()
  title: string;

  @Column()
  author: string;

  @Column('decimal')
  price: number;

  @Column()
  currency: string;

  @Column()
  imageUrl: string;

  @Column()
  sourceUrl: string;

  @ManyToOne(() => Category)
  category: Category;

  @Column({ type: 'timestamptz' })
  lastScrapedAt: Date;
}
