import type { ProjectId } from "./projects";

export type Course = { code: string; name: string; grade: "A" | "B"; projectId: ProjectId };

/** Course grades. They belong to the course, not to the project itself. */
export const coursework: Course[] = [
  { code: "1101023", name: "Project in Basic Software Development", grade: "A", projectId: "healthcare-clinic" },
  { code: "1101033", name: "Project in Basic Data Science", grade: "A", projectId: "healthcare-clinic" },
  { code: "1101153", name: "Project in Information System Analysis and Design", grade: "B", projectId: "hotel-booking" },
  { code: "1101403", name: "Project in Database Administration", grade: "A", projectId: "chanel" },
  { code: "1101093", name: "Project in Object-Oriented Programming and Data Structures", grade: "A", projectId: "supercare" },
  { code: "1101133", name: "Project in iOS Application Development", grade: "A", projectId: "sut-findback" },
  { code: "1101103", name: "Project in Scripting Language Application Development", grade: "A", projectId: "spendsense" },
  { code: "1101911", name: "Project in Digital Technology I", grade: "A", projectId: "wonwan" },
];

/** From the transcript as a whole, separate from the project courses above. */
export const transcript = { gpax: "3.14", creditsEarned: 131 };

export const coursesFor = (id: ProjectId) => coursework.filter((course) => course.projectId === id);
