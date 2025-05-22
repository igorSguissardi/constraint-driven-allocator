import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Displacements } from "./Displacements";
import { Projects } from "./Projects";

@Index("projects_displacements_pkey", ["id"], { unique: true })
@Entity("projects_displacements", { schema: "public" })
export class ProjectsDisplacements {
  @PrimaryGeneratedColumn({ type: "integer", name: "id" })
  id: number;

  @ManyToOne(
    () => Displacements,
    (displacements) => displacements.projectsDisplacements
  )
  @JoinColumn([{ name: "displacement_id", referencedColumnName: "id" }])
  displacement: Displacements;

  @ManyToOne(() => Projects, (projects) => projects.projectsDisplacements)
  @JoinColumn([{ name: "project_id", referencedColumnName: "id" }])
  project: Projects;
}
