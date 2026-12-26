import type { ProjectId } from "./projects";

/** Short notes on real decisions, each one traceable to the project repository. */
export const notes: { title: string; body: string; projectId: ProjectId }[] = [
  {
    title: "From one file to components",
    body: "The CHANEL website keeps its markup in hardcoded HTML pages. The mobile app that followed is split into reusable components, shares cart and favourites through React Context, and uses file-based routing.",
    projectId: "chanel",
  },
  {
    title: "An image that grows as you scroll",
    body: "Each image section on the CHANEL website is taller than the screen, with a sticky frame inside it. JavaScript measures how far the section has moved and scales the image from 85% to full size.",
    projectId: "chanel",
  },
  {
    title: "Keeping the model behind the server",
    body: "Wonwan never calls Gemini from the browser. PHP handlers build the prompt, send the request and pass the answer back to the page, so the API key stays on the server.",
    projectId: "wonwan",
  },
];
