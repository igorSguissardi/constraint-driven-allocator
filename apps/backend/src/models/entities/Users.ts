import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Displacements } from "./Displacements";
import { Emissions } from "./Emissions";
import { Engines } from "./Engines";
import { Exchanges } from "./Exchanges";
import { Powers } from "./Powers";
import { Projects } from "./Projects";
import { Requests } from "./Requests";
import { RequestAreas } from "./RequestAreas";

@Index("users_email_key", ["email"], { unique: true })
@Index("users_pkey", ["id"], { unique: true })
@Entity("users", { schema: "public" })
export class Users {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: true })
  name: string | null;

  @Column("character varying", { name: "email", nullable: true, unique: true })
  email: string | null;

  @Column("character varying", { name: "password", nullable: true })
  password: string | null;

  @Column("integer", { name: "role", nullable: true })
  role: number | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @OneToMany(() => Displacements, (displacements) => displacements.user)
  displacements: Displacements[];

  @OneToMany(() => Emissions, (emissions) => emissions.user)
  emissions: Emissions[];

  @OneToMany(() => Engines, (engines) => engines.user)
  engines: Engines[];

  @OneToMany(() => Exchanges, (exchanges) => exchanges.user)
  exchanges: Exchanges[];

  @OneToMany(() => Powers, (powers) => powers.user)
  powers: Powers[];

  @OneToMany(() => Projects, (projects) => projects.user)
  projects: Projects[];

  @OneToMany(() => Requests, (requests) => requests.user)
  requests: Requests[];

  @ManyToOne(() => RequestAreas, (requestAreas) => requestAreas.users)
  @JoinColumn([{ name: "request_area", referencedColumnName: "id" }])
  requestArea: RequestAreas;
}
