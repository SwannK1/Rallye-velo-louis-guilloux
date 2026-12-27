import type { Metadata } from "next";
import Button from "@/components/Button";
import { pageMetadata, SITE_NAME } from "@/lib/seo";

const title = "Livret de l’édition 2026";
const description =
  "Le livret du participant de la Randonnée vélo Louis Guilloux, 20 septembre 2026 à Saint-Brieuc.";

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
        Retrouvez le parcours complet dans sa version numérique (PDF, 18,02 Mo).
      </p>
      <Button href="/livret.pdf" variant="accent" external>
        Ouvrir le livret PDF
      </Button>
    </div>
  );
}
