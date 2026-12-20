import Head from "next/head";
import Navigation from "@/components/navigation";
import { email } from "@/components/hero";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy policy — Dennis Boguslavskiy</title>
      </Head>
      <Navigation />
      <main className="wrap section standalone policy">
        <h1>
          Privacy policy<span>.</span>
        </h1>
        <p>
          This policy explains how information is handled when you visit Dennis Boguslavskiy’s
          portfolio.
        </p>
        <h2>Information and use</h2>
        <p>
          If you email me, I use your name, email address, and the details you share to respond to
          your message.
        </p>
        <p>
          This website is hosted by Vercel. Technical information such as your IP address, browser
          type, operating system, and pages visited may be processed to deliver the site, maintain
          security, and improve performance.
        </p>
        <h2>Third-party services</h2>
        <p>
          Links to GitHub, LinkedIn, and project websites take you to services with their own
          privacy policies.
        </p>
        <h2>Data retention and security</h2>
        <p>
          I retain personal information only as long as needed for the purposes above or as required
          by law. I take reasonable measures to protect it from unauthorized access, use, or
          disclosure.
        </p>
        <h2>Your rights</h2>
        <p>
          To ask about your information, request access, correction, or deletion, or object to or
          restrict processing, email <a href={"mailto:" + email}>{email}</a>.
        </p>
        <h2>Changes</h2>
        <p>Any updates to this privacy policy will be posted on this page.</p>
      </main>
    </>
  );
}
