import Link from "next/link";
import { Both } from "@/components/i18n/Both";
import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";
import type { Course } from "@/data/coursework";
import { getProject } from "@/data/projects";
import styles from "./projects.module.css";

/** Course records. `showProject` adds a column linking each course to its project. */
export function CourseworkTable({ courses, caption, showProject = false }: { courses: Course[]; caption: React.ReactNode; showProject?: boolean }) {
  return (
    <table className={styles.courses}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr><th scope="col"><T>Course code</T></th><th scope="col"><T>Academic course</T></th>{showProject && <th scope="col"><T>Project</T></th>}<th scope="col"><T>Course grade</T></th></tr>
      </thead>
      <tbody>
        {courses.map((course) => (
          <tr key={course.code}>
            <td data-label="Course code" data-label-th="รหัสวิชา" className="mono">{course.code}</td>
            <th scope="row">{course.name}</th>
            {showProject && <td data-label="Project" data-label-th="โปรเจกต์"><Link className="link" href={`/works/${course.projectId}`}>{getProject(course.projectId).name}</Link></td>}
            <td data-label="Course grade" data-label-th="เกรดรายวิชา" className={styles.grade}>{course.grade}</td>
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
          <CourseworkTable courses={courses} caption={<Both en={`Courses related to ${projectName}`} th={`รายวิชาที่เกี่ยวข้องกับ ${projectName}`} />} />
          <p className={styles.note}><T>The grade belongs to the course. It is not a separate score for the project.</T></p>
        </div>
      </div>
    </section>
  );
}
