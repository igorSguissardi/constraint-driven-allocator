import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Cars } from "./Cars";
import { Users } from "./Users";
import { ProjectsPowers } from "./ProjectsPowers";
import { Requests } from "./Requests";

@Index("powers_pkey", ["id"], { unique: true })
@Entity("powers", { schema: "public" })
export class Powers {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: true })
  name: string | null;

  @Column("boolean", { name: "status", nullable: true })
  status: boolean | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp without time zone", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @OneToMany(() => Cars, (cars) => cars.power)
  cars: Cars[];

  @ManyToOne(() => Users, (users) => users.powers)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;

  @OneToMany(() => ProjectsPowers, (projectsPowers) => projectsPowers.power)
  projectsPowers: ProjectsPowers[];

  @OneToMany(() => Requests, (requests) => requests.power)
  requests: Requests[];
}
