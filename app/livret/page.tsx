import Link from "next/link";
import { parcoursData } from "@/lib/data/parcours";
import { getEtapeBySlug } from "@/lib/data/etapes";
import type { Metadata } from "next";
import Button from "@/components/Button";
import { pageMetadata, SITE_NAME } from "@/lib/seo";

const title = "Livret et étapes de l’édition 2026";
const description =
  "Retrouvez les douze étapes du 20 septembre 2026 à Saint-Brieuc, ouvrez les fiches disponibles ou téléchargez le livret de la randonnée Louis Guilloux.";

export const metadata: Metadata = {
  title,
  ...pageMetadata({
    ogTitle: `${title} | ${SITE_NAME}`,
    description,
    path: "/livret",
  }),
};

export default function LivretPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <h1
        className="text-3xl sm:text-4xl mb-4"
        style={{ color: "var(--ink)" }}
      >
        Livret du participant
      </h1>
      <p
        className="text-lg leading-relaxed mb-6"
        style={{ color: "var(--ink-light)" }}
      >
        Retrouvez les étapes de la randonnée du 20 septembre 2026, les extraits
        littéraires et les informations pratiques de chaque lieu.
      </p>
      <p
        className="text-sm font-sans mb-6"
        style={{ color: "var(--ink-light)" }}
      >
        Le livret complet est disponible en PDF (18,9 Mo). Vous pouvez aussi consulter les étapes ci-dessous sans télécharger le fichier.
      </p>
      <Button href="/livret.pdf" variant="accent" external>
        Ouvrir le livret PDF
      </Button>
      <section aria-labelledby="sommaire" className="mt-10 border-t pt-7" style={{borderColor:"var(--frame)"}}>
        <h2 id="sommaire" className="text-2xl">Les étapes en lecture directe</h2>
        <p className="mt-2 mb-6 leading-relaxed">Sélectionnez un lieu pour lire sa fiche. Les étapes sans fiche publiée restent indiquées dans l’ordre du parcours.</p>
        <div className="grid gap-6 sm:grid-cols-2">{parcoursData.map((route)=>(
          <section className="min-w-0" key={route.id}>
            <h3 className="text-xl">{route.name}</h3>
            <p className="mt-1 mb-3 text-sm font-sans">{route.distance} · {route.etapeSlugs?.length} étapes</p>
            <ol className="pl-5 list-decimal leading-snug">{route.etapeSlugs?.map((slug)=>{
              const etape=getEtapeBySlug(slug);
              if(!etape)return null;
              const cls="inline-flex min-h-11 items-center py-2 align-middle";
              return <li key={slug}>{etape.status==="published"
                ? <Link prefetch={false} className={cls+" underline underline-offset-4"} href={"/etapes/"+slug}>{etape.title}</Link>
                : <span className={cls}>{etape.title} (sans fiche)</span>}</li>
            })}</ol>
            <Link prefetch={false} className="mt-3 inline-flex min-h-11 items-center underline underline-offset-4" href={"/parcours/"+route.slug}>Voir le parcours {route.id==="matin"?"du matin":"de l’après-midi"} →</Link>
          </section>
        ))}</div>
      </section>
    </div>
  );
}
