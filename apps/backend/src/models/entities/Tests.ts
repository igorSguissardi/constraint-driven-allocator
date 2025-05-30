import {
  Column,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Requests } from "./Requests";
import { TestsCar } from "./TestsCar";

@Index("tests_pkey", ["id"], { unique: true })
@Entity("tests", { schema: "public" })
export class Tests {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: true })
  name: string | null;

  @Column("character varying", { name: "status", nullable: true })
  status: string | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp without time zone", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @OneToMany(() => Requests, (requests) => requests.test)
  requests: Requests[];

  @OneToMany(() => TestsCar, (testsCar) => testsCar.test)
  testsCars: TestsCar[];
}
