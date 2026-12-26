import type { Metadata } from "next";
import Link from "next/link";
import { Title } from "@/components/motion/Title";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap page-head">
      <Title as="h1">This room is dark.</Title>
      <p className="lead">There is no page at this address.</p>
      <div className="actions"><Link className="button" href="/">Go to the homepage</Link><Link className="button" href="/works">View works</Link></div>
    </section>
  );
}
