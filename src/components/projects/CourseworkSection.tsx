import Link from "next/link";
import { Title } from "@/components/motion/Title";
import type { Course } from "@/data/coursework";
import { getProject } from "@/data/projects";
import styles from "./projects.module.css";

/** Course records. `showProject` adds a column linking each course to its project. */
export function CourseworkTable({ courses, caption, showProject = false }: { courses: Course[]; caption: string; showProject?: boolean }) {
  return (
    <table className={styles.courses}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr><th scope="col">Course code</th><th scope="col">Academic course</th>{showProject && <th scope="col">Project</th>}<th scope="col">Course grade</th></tr>
      </thead>
      <tbody>
        {courses.map((course) => (
          <tr key={course.code}>
            <td data-label="Course code" className="mono">{course.code}</td>
            <th scope="row">{course.name}</th>
            {showProject && <td data-label="Project"><Link className="link" href={`/works/${course.projectId}`}>{getProject(course.projectId).name}</Link></td>}
            <td data-label="Course grade" className={styles.grade}>{course.grade}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CourseworkSection({ courses, projectName }: { courses: Course[]; projectName: string }) {
  if (!courses.length) return null;
  return (
    <section className="section ruled" aria-labelledby="coursework">
      <div className={`wrap ${styles.twoCol}`}>
        <Title id="coursework">Related coursework</Title>
        <div>
          <CourseworkTable courses={courses} caption={`Courses related to ${projectName}`} />
          <p className={styles.note}>The grade belongs to the course. It is not a separate score for the project.</p>
        </div>
      </div>
    </section>
  );
}
