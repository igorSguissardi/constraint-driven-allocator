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
import { Tests } from "./Tests";
import { Users } from "./Users";

@Index("requests_pkey", ["id"], { unique: true })
@Entity("requests", { schema: "public" })
export class Requests {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("integer", { name: "working_days", nullable: true })
  workingDays: number | null;

  @Column("text", { name: "description", nullable: true })
  description: string | null;

  @Column("integer", { name: "phase", nullable: true })
  phase: number | null;

  @Column("character varying", { name: "classification", nullable: true })
  classification: string | null;

  @Column("boolean", { name: "carbody", nullable: true })
  carbody: boolean | null;

  @Column("character varying", { name: "local", nullable: true })
  local: string | null;

  @Column("boolean", { name: "destructive", nullable: true })
  destructive: boolean | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp without time zone", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @ManyToOne(() => Displacements, (displacements) => displacements.requests)
  @JoinColumn([{ name: "displacement_id", referencedColumnName: "id" }])
  displacement: Displacements;

  @ManyToOne(() => Emissions, (emissions) => emissions.requests)
  @JoinColumn([{ name: "emission_id", referencedColumnName: "id" }])
  emission: Emissions;

  @ManyToOne(() => Engines, (engines) => engines.requests)
  @JoinColumn([{ name: "engine_id", referencedColumnName: "id" }])
  engine: Engines;

  @ManyToOne(() => Exchanges, (exchanges) => exchanges.requests)
  @JoinColumn([{ name: "exchange_id", referencedColumnName: "id" }])
  exchange: Exchanges;

  @ManyToOne(() => Powers, (powers) => powers.requests)
  @JoinColumn([{ name: "power_id", referencedColumnName: "id" }])
  power: Powers;

  @ManyToOne(() => Projects, (projects) => projects.requests)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;

  @ManyToOne(() => Tests, (tests) => tests.requests)
  @JoinColumn([{ name: "test_id", referencedColumnName: "id" }])
  test: Tests;

  @ManyToOne(() => Users, (users) => users.requests)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;
}
