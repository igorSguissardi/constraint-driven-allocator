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
import { ProjectsEmissions } from "./ProjectsEmissions";
import { ProjectsEngines } from "./ProjectsEngines";
import { ProjectsExchanges } from "./ProjectsExchanges";
import { ProjectsPowers } from "./ProjectsPowers";
import { Requests } from "./Requests";

@Index("projects_pkey", ["id"], { unique: true })
@Entity("projects", { schema: "public" })
export class Projects {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @Column("character varying", { name: "name", nullable: true })
  name: string | null;

  @Column("character varying", { name: "model", nullable: true })
  model: string | null;

  @Column("timestamp without time zone", { name: "start_investigation_time", nullable: true })
  startInvestigationTime: Date | null;

  @Column("timestamp without time zone", { name: "end_investigation_time", nullable: true })
  endInvestigationTime: Date | null;

  @Column("character varying", { name: "phases_time", nullable: true })
  phasesTime: string | null;

  @Column("boolean", { name: "status", nullable: true })
  status: boolean | null;

  @Column("character varying", { name: "local", nullable: true })
  local: string | null;

  @Column("timestamp without time zone", { name: "created_at", nullable: true })
  createdAt: Date | null;

  @Column("timestamp without time zone", { name: "updated_at", nullable: true })
  updatedAt: Date | null;

  @OneToMany(() => Cars, (cars) => cars.project)
  cars: Cars[];

  @ManyToOne(() => Users, (users) => users.projects)
  @JoinColumn([{ name: "user_id", referencedColumnName: "id" }])
  user: Users;

  @OneToMany(
    () => ProjectsDisplacements,
    (projectsDisplacements) => projectsDisplacements.project
  )
  projectsDisplacements: ProjectsDisplacements[];

  @OneToMany(
    () => ProjectsEmissions,
    (projectsEmissions) => projectsEmissions.project
  )
  projectsEmissions: ProjectsEmissions[];

  @OneToMany(
    () => ProjectsEngines,
    (projectsEngines) => projectsEngines.project
  )
  projectsEngines: ProjectsEngines[];

  @OneToMany(
    () => ProjectsExchanges,
    (projectsExchanges) => projectsExchanges.project
  )
  projectsExchanges: ProjectsExchanges[];

  @OneToMany(() => ProjectsPowers, (projectsPowers) => projectsPowers.project)
  projectsPowers: ProjectsPowers[];

  @OneToMany(() => Requests, (requests) => requests.project)
  requests: Requests[];
}
