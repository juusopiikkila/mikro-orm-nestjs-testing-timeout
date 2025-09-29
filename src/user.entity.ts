import {
  BaseEntity,
  Entity,
  PrimaryKey,
  Property,
} from '@mikro-orm/sqlite';

@Entity()
export class User extends BaseEntity {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;
}
