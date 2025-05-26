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
import { ProjectsEngines } from "./ProjectsEngines";
import { Requests } from "./Requests";

@Index("engines_pkey", ["id"], { unique: true })
@Entity("engines", { schema: "public" })
export class Engines {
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

  @OneToMany(() => Cars, (cars) => cars.engine)
  cars: Cars[];

  @ManyToOne(() => Users, (users) => users.engines)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;

  @OneToMany(() => ProjectsEngines, (projectsEngines) => projectsEngines.engine)
  projectsEngines: ProjectsEngines[];

  @OneToMany(() => Requests, (requests) => requests.engine)
  requests: Requests[];
}
