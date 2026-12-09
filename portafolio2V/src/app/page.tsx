import Link from 'next/link';

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/es/" />
      <p>
        Redirigiendo a <Link href="/es/">SamuMeza Studio</Link>…
      </p>
    </>
  );
}
