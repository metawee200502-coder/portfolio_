import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/i18n/T";
import { Title } from "@/components/motion/Title";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap page-head">
      <Title as="h1">This room is dark.</Title>
      <p className="lead"><T>There is no page at this address.</T></p>
      <div className="actions"><Link className="button" href="/"><T>Go to the homepage</T></Link><Link className="button" href="/works"><T>View works</T></Link></div>
    </section>
  );
}
