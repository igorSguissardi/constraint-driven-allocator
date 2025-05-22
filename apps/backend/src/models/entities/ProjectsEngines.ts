import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Engines } from "./Engines";
import { Projects } from "./Projects";

@Index("projects_engines_pkey", ["id"], { unique: true })
@Entity("projects_engines", { schema: "public" })
export class ProjectsEngines {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @ManyToOne(() => Engines, (engines) => engines.projectsEngines)
  @JoinColumn([{ name: "engine_id", referencedColumnName: "id" }])
  engine: Engines;

  @ManyToOne(() => Projects, (projects) => projects.projectsEngines)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;
}
