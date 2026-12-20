import Head from "next/head";
import "@fontsource-variable/geist/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/big-shoulders/standard.css";
import "@/styles/globals.css";
import "@/styles/film.css";
import "@/styles/hero.css";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="theme-color" content="#110f0e" />
        <link rel="icon" href="/db.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
