import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EtapeThumb from "@/components/EtapeThumb";
import Quote from "@/components/Quote";
import RouteDivider from "@/components/RouteDivider";
import { getEtapesByRouteId } from "@/lib/data/etapes";
import { getImageById } from "@/lib/data/images";
import { getParcoursById } from "@/lib/data/parcours";
import { pageMetadata, SITE_NAME } from "@/lib/seo";

const title = "Programme du 20 septembre 2026";
const description =
  "Retour sur la journée du 20 septembre 2026 à vélo, de Saint-Brieuc à Hillion, sur les pas de Louis Guilloux et Georges Palante.";

export const metadata: Metadata = {
  title,
  ...pageMetadata({ ogTitle: `${title} | ${SITE_NAME}`, description, path: "/programme" }),
};

const morning = getEtapesByRouteId("matin");
const afternoon = getEtapesByRouteId("apres-midi");
const gare = getImageById("gare-saint-brieuc-contemporaine");
const villa = getImageById("villa-rohannec-h-contemporaine");
const hillion = getImageById("hillion-eglise-contemporaine");

function RouteList({ routeId }: { routeId: "matin" | "apres-midi" }) {
  const route = getParcoursById(routeId);
  const etapes = routeId === "matin" ? morning : afternoon;
  if (!route) return null;

  return (
    <section className="py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl">
          {routeId === "matin" ? "10 H · " : "13 H 30 · "}
          {route.name.toUpperCase()}
        </h2>
        <span className="font-sans text-sm" style={{ color: "var(--stone)" }}>{route.distance}</span>
      </div>
      <ol className="space-y-3">
        {etapes.map((etape) => (
          <li key={etape.id}>
            <Link href={`/etapes/${etape.slug}`} className="card-link flex items-center gap-4 rounded-xl border p-4" style={{ borderColor: "var(--frame)" }}>
              <EtapeThumb etape={etape} />
              <span>
                <span className="block font-medium">{etape.title}</span>
                {etape.theme && <span className="block text-sm" style={{ color: "var(--stone)" }}>{etape.theme}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href={`/parcours/${route.slug}`} className="mt-6 inline-block font-sans text-sm font-semibold" style={{ color: "var(--accent)" }}>
        Voir le tracé du parcours {routeId === "matin" ? "du matin" : "de l'après-midi"} →
      </Link>
    </section>
  );
}

export default function ProgrammePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="mb-10 text-center">
        <p className="mb-3 font-sans text-xs font-semibold tracking-widest" style={{ color: "var(--accent)" }}>
          DIMANCHE 20 SEPTEMBRE 2026 · SAINT-BRIEUC
        </p>
        <h1 className="text-4xl sm:text-5xl">Programme</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg" style={{ color: "var(--ink-light)" }}>{description} Deux parcours, une pause à la Villa Rohannec&apos;h, et une lecture à chaque étape.</p>
      </header>

      <figure className="relative mb-8 aspect-[16/7] overflow-hidden rounded-xl">
        <Image src={`/images/lieux/${gare.fileName}`} alt={gare.alt} fill priority sizes="(min-width: 896px) 896px, 100vw" className="object-cover" />
      </figure>

      <RouteList routeId="matin" />
      <RouteDivider />

      <section className="grid gap-6 py-10 sm:grid-cols-2 sm:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image src={`/images/lieux/${villa.fileName}`} alt={villa.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="font-sans text-xs font-semibold tracking-widest" style={{ color: "var(--accent)" }}>12 H 30 · PAUSE</p>
          <h2 className="mt-2 text-2xl">Pique-nique — Villa Rohannec&apos;h</h2>
          <p className="mt-3" style={{ color: "var(--ink-light)" }}>Présentation du lieu et activités littéraires, avant le départ du parcours de l&apos;après-midi depuis le collège Ernest Renan.</p>
        </div>
      </section>

      <Quote author="Louis Guilloux" work="Souvenirs sur Georges Palante">
        Le départ pour Hillion était toujours une véritable expédition. Il fallait d&apos;abord prendre le petit train de Saint-Brieuc et descendre au lieu-dit Les Aubiers : là, un voisin l&apos;attendait avec son âne et une carriole.
      </Quote>

      <figure className="relative mt-10 aspect-[16/7] overflow-hidden rounded-xl">
        <Image src={`/images/lieux/${hillion.fileName}`} alt={hillion.alt} fill sizes="(min-width: 896px) 896px, 100vw" className="object-cover" />
      </figure>

      <RouteList routeId="apres-midi" />
      <RouteDivider tone="accent-secondary" />

      <section className="py-10 text-center">
        <p className="font-sans text-xs font-semibold tracking-widest" style={{ color: "var(--accent)" }}>18 H · ARRIVÉE</p>
        <h2 className="mt-2 text-2xl">Maison Louis Guilloux — 13 rue Lavoisier</h2>
        <p className="mt-3" style={{ color: "var(--ink-light)" }}>Le parcours se terminait là où vécurent Louis et Renée Guilloux, à Saint-Brieuc.</p>
        <Link href="/louis-guilloux" className="mt-4 inline-block font-sans text-sm font-semibold" style={{ color: "var(--accent)" }}>En savoir plus →</Link>
      </section>

      <p className="rounded-xl border p-5 text-sm" style={{ borderColor: "var(--frame)", background: "var(--muted)", color: "var(--ink-light)" }}>
        L’édition 2026 est terminée. Retrouvez{" "}
        <Link href="/livret" className="font-semibold underline underline-offset-4">le livret des lectures</Link>{" "}
        et les <Link href="/infos-pratiques" className="font-semibold underline underline-offset-4">informations pratiques de la journée</Link>.
      </p>
    </div>
  );
}
