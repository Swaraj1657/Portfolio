import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { credentials } from "../../../config/credentials";

type CredentialPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return credentials.map(({ slug }) => ({ slug }));
}

async function getCredential(params: CredentialPageProps["params"]) {
  const { slug } = await params;
  const credential = credentials.find((entry) => entry.slug === slug);
  if (!credential) notFound();
  return credential;
}

export async function generateMetadata({ params }: CredentialPageProps): Promise<Metadata> {
  const { title } = await getCredential(params);
  return { title: `${title} | The Workshop`, robots: { index: false } };
}

export default async function CredentialPage({ params }: CredentialPageProps) {
  const document = await getCredential(params);
  const imagePath = `/credentials/${document.slug}.png`;
  const sectionName = document.section === "experience" ? "Experience" : "Achievements";

  return (
    <main className="credential-page workshop-shell mx-auto">
      <Link className="portfolio-text-link" href={`/#${document.section}`}>Back to {sectionName}</Link>
      <header>
        <h1>{document.title}</h1>
        <p>{document.issuer}{"date" in document && ` · ${document.date}`}</p>
      </header>
      <a className="portfolio-primary" href={imagePath} target="_blank" rel="noreferrer">Open full-size image</a>
      <Image unoptimized src={imagePath} alt={`${document.title} issued by ${document.issuer} to Swaraj Pendhare`} width={document.width} height={document.height} />
    </main>
  );
}
