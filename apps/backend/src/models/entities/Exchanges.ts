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
import { ProjectsExchanges } from "./ProjectsExchanges";
import { Requests } from "./Requests";

@Index("exchanges_pkey", ["id"], { unique: true })
@Entity("exchanges", { schema: "public" })
export class Exchanges {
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

  @OneToMany(() => Cars, (cars) => cars.exchange)
  cars: Cars[];

  @ManyToOne(() => Users, (users) => users.exchanges)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;

  @OneToMany(
    () => ProjectsExchanges,
    (projectsExchanges) => projectsExchanges.exchange
  )
  projectsExchanges: ProjectsExchanges[];

  @OneToMany(() => Requests, (requests) => requests.exchange)
  requests: Requests[];
}
