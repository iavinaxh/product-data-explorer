import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class ProductDetail {
  @PrimaryColumn()
  productId: number;

  @Column('text')
  description: string;

  @Column('jsonb')
  specs: Record<string, any>;

  @Column('float', { nullable: true })
  ratingsAvg: number;

  @Column('int', { nullable: true })
  reviewsCount: number;
}
