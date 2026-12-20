import Head from "next/head";
import "@fontsource-variable/geist/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="theme-color" content="#f8f9fa" />
        <link rel="icon" href="/db.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
