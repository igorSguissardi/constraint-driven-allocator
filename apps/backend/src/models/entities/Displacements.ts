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
import { ProjectsDisplacements } from "./ProjectsDisplacements";
import { Requests } from "./Requests";

@Index("displacements_pkey", ["id"], { unique: true })
@Entity("displacements", { schema: "public" })
export class Displacements {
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

  @OneToMany(() => Cars, (cars) => cars.displacement)
  cars: Cars[];

  @ManyToOne(() => Users, (users) => users.displacements)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;

  @OneToMany(
    () => ProjectsDisplacements,
    (projectsDisplacements) => projectsDisplacements.displacement
  )
  projectsDisplacements: ProjectsDisplacements[];

  @OneToMany(() => Requests, (requests) => requests.displacement)
  requests: Requests[];
}
