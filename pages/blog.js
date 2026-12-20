import Link from "next/link";
import Head from "next/head";
import Navigation from "@/components/navigation";

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog — Dennis Boguslavskiy</title>
      </Head>
      <Navigation />
      <main className="wrap section standalone">
        <h1>
          Blog<span>.</span>
        </h1>
        <p>Posts coming soon.</p>
        <Link className="button primary" href="/#projects">
          View projects
        </Link>
      </main>
    </>
  );
}
