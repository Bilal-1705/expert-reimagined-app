import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/reduire-impots-avant-31-decembre";
const PUBLISHED = "2026-11-29";
const UPDATED = "2026-12-26";
const TITLE = "Réduire ses impôts avant le 31 décembre : les leviers";
const DESCRIPTION =
  "Dons, PER, emploi à domicile, garde d'enfant : ce qu'un particulier peut encore faire avant le 31 décembre pour réduire son impôt 2027, avec exemples chiffrés.";

const faq = [
  {
    q: "Une dépense payée le 2 janvier compte-t-elle pour l'année précédente ?",
    a: "Non. Les dons, les versements sur un PER et les dépenses d'emploi à domicile comptent pour l'année au cours de laquelle ils sont effectués. Un versement fait en janvier 2027 sera pris en compte sur les revenus de 2027, déclarés en 2028. Pour réduire l'impôt calculé sur vos revenus de 2026, il faut agir d'ici le 31 décembre 2026, en gardant une marge pour les délais bancaires.",
  },
  {
    q: "Quelle différence entre une réduction et un crédit d'impôt ?",
    a: "Une réduction d'impôt diminue l'impôt dû, mais ne peut pas descendre en dessous de zéro : si vous n'êtes pas imposable, elle est perdue. Un crédit d'impôt, comme celui de l'emploi à domicile ou des frais de garde hors du domicile, est remboursé par l'administration lorsqu'il dépasse l'impôt.",
  },
  {
    q: "Le plafond des dons à 75 % est-il toujours de 1 000 € ?",
    a: "Non. Pour les dons faits en 2026 aux organismes qui fournissent repas, soins ou logement aux personnes en difficulté, ou qui aident les victimes de violences domestiques, la réduction de 75 % s'applique jusqu'à 2 000 € de dons. Au-delà, le surplus ouvre droit à 66 %, dans la limite de 20 % du revenu imposable. Le relèvement vient de la loi de finances pour 2026.",
  },
  {
    q: "Un versement sur un PER est-il intéressant si je suis peu imposé ?",
    a: "Souvent moins. L'économie dépend de votre tranche marginale : 1 000 € déduits font gagner 110 € dans une tranche à 11 %, 300 € dans une tranche à 30 %. Les sommes restent en principe bloquées jusqu'à la retraite et les versements déduits seront imposés à la sortie. Pour un foyer peu imposé, mieux vaut en parler avant de verser.",
  },
  {
    q: "Le projet de loi de finances 2027 change-t-il ces règles ?",
    a: "Le budget 2027 a été adopté par le Parlement le 18 décembre 2026 et soumis au Conseil constitutionnel : au 26 décembre, il n'était pas promulgué. Les règles présentées ici sont celles qui s'appliquent aux dépenses de 2026. Le cabinet mettra cette page à jour après la publication de la loi.",
  },
];

export const Route = createFileRoute("/actualites/reduire-impots-avant-31-decembre")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE}${PATH}` },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: articleJsonLd({
          headline: TITLE,
          description: DESCRIPTION,
          url: `${SITE}${PATH}`,
          datePublished: PUBLISHED,
          dateModified: UPDATED,
          image: "https://erkilic.fr/og-cabinet.jpg",
        }),
      },
      {
        type: "application/ld+json",
        children: faqJsonLd(faq.map((f) => ({ q: f.q, plainAnswer: f.a }))),
      },
    ],
  }),
  component: () => (
    <ContentPage
      breadcrumbs={[
        { label: "Accueil", to: "/" },
        { label: "Actualités", to: "/actualites" },
        { label: "Réduire ses impôts avant le 31 décembre" },
      ]}
      eyebrow="Actualités · Fiscalité des particuliers"
      h1="Réduire ses impôts avant le 31 décembre :"
      italic="ce qu'un particulier peut encore faire"
      datePublished={PUBLISHED}
      dateModified={UPDATED}
      intro={
        <>
          <p>
            L'impôt que vous paierez en 2027 se calcule sur vos revenus de 2026. Les dons, les
            versements sur un plan d'épargne retraite et les dépenses d'emploi à domicile comptent
            pour l'année où vous les faites : ce qui n'est pas réglé le 31 décembre attendra la
            déclaration suivante. Il reste donc quelques semaines pour utiliser des dispositifs
            souvent connus, mais rarement employés au bon moment.
          </p>
          <p className="mt-4">
            Cette page s'adresse aux particuliers de Montpellier, Juvignac et de l'Hérault. Elle
            reprend les règles en vigueur pour 2026, vérifiées sur Service-public.fr. Les dirigeants
            qui cherchent à réduire l'impôt de leur société liront plutôt notre article sur{" "}
            <Link
              to="/actualites/optimisation-fiscale-fin-annee"
              className="font-bold underline underline-offset-4"
            >
              l'optimisation fiscale de fin d'année des entreprises
            </Link>
            .
          </p>
        </>
      }
      sections={[
        {
          title: "Avant tout : connaître sa tranche et son impôt",
          body: (
            <>
              <p>
                <strong>En bref :</strong> un avantage fiscal n'a de valeur que s'il trouve un impôt
                à réduire, et une déduction rapporte d'autant plus que votre tranche marginale est
                élevée.
              </p>
              <p className="mt-4">
                Reprenez votre dernier avis d'impôt (revenus de 2025) et estimez ce qui a changé en
                2026 : hausse de salaire, naissance, départ d'un enfant, revenus locatifs. Deux
                familles d'avantages coexistent. Les crédits d'impôt (emploi à domicile, garde
                d'enfant hors du domicile) sont remboursés même si vous n'êtes pas imposable. Les
                réductions d'impôt (dons) ne servent que si vous payez de l'impôt. Les déductions du
                revenu (PER) font baisser la base imposable, donc leur intérêt dépend de la tranche.
              </p>
            </>
          ),
        },
        {
          title: "Dons aux associations : 66 % ou 75 % de réduction",
          body: (
            <>
              <p>
                <strong>En bref :</strong> un don à un organisme d'intérêt général donne droit à une
                réduction de 66 %, portée à 75 % jusqu'à 2 000 € pour les organismes d'aide aux
                personnes en difficulté.
              </p>
              <p className="mt-4">
                Pour un organisme d'intérêt général ou reconnu d'utilité publique, la réduction est
                de 66 % du montant donné, dans la limite de 20 % du revenu imposable. Pour les
                organismes qui fournissent gratuitement des repas, des soins ou un logement aux
                personnes en difficulté, ou qui aident les victimes de violences domestiques, le
                taux est de 75 % jusqu'à 2 000 € de dons sur l'année. Ce plafond était de 1 000 €
                auparavant : la loi de finances pour 2026 l'a doublé. Au-delà de 2 000 €, la part
                supplémentaire bénéficie du taux de 66 %. Si vos dons dépassent la limite de 20 %,
                l'excédent se reporte sur les cinq années suivantes.
              </p>
              <p className="mt-4">
                Exemple : un foyer de Juvignac donne 300 € à une association d'intérêt général et
                600 € à une banque alimentaire de l'Hérault. Il obtient 198 € (66 % de 300 €) plus
                450 € (75 % de 600 €), soit 648 € de réduction. Les 900 € donnés lui coûtent
                finalement 252 €. Gardez les reçus fiscaux : ils sont exigés en cas de contrôle.
              </p>
            </>
          ),
        },
        {
          title: "PER : déduire ses versements de son revenu imposable",
          body: (
            <>
              <p>
                <strong>En bref :</strong> les versements sur un plan d'épargne retraite se
                déduisent du revenu, dans un plafond propre à chaque membre du foyer.
              </p>
              <p className="mt-4">
                Pour un salarié, le plafond 2026 est égal à 10 % des revenus d'activité nets de
                frais professionnels de 2025, avec un maximum de 37 680 €, ou à 4 710 € si ce
                montant est plus élevé. S'y ajoute la part non utilisée des plafonds des années
                précédentes. Le montant exact figure sur votre avis d'impôt 2026, à la rubrique
                consacrée à l'épargne retraite. Les indépendants ont un plafond calculé autrement,
                sur leur bénéfice.
              </p>
              <p className="mt-4">
                Exemple : une salariée de Montpellier a gagné 40 000 € nets en 2025. Son plafond
                vaut 4 710 €, car 10 % de 40 000 € donnent seulement 4 000 €. Si elle verse 3 000 €
                avant le 31 décembre et que sa tranche marginale est de 30 %, son impôt baisse de
                900 €. Dans une tranche à 11 %, l'économie tombe à 330 €. En contrepartie, l'épargne
                est en principe bloquée jusqu'à la retraite et les sommes déduites seront imposées à
                la sortie. Le PER se raisonne comme un placement de long terme, pas comme un réflexe
                de décembre.
              </p>
            </>
          ),
        },
        {
          title: "Emploi à domicile : 50 % des dépenses en crédit d'impôt",
          body: (
            <>
              <p>
                <strong>En bref :</strong> ménage, jardinage, soutien scolaire ou garde d'enfant à
                domicile ouvrent droit à un crédit d'impôt de 50 % des sommes payées dans l'année.
              </p>
              <p className="mt-4">
                Les dépenses sont retenues dans la limite de 12 000 € par an, soit 6 000 € de crédit
                au maximum. Ce plafond augmente de 1 500 € par enfant à charge (750 € en garde
                alternée) et par membre du foyer de plus de 65 ans, sans dépasser 15 000 €. La
                première année où vous employez directement un salarié, il passe à 15 000 €, et
                jusqu'à 18 000 € avec les majorations. Il atteint 20 000 € pour un foyer qui compte
                une personne invalide dans les cas prévus par la loi. Certaines activités ont leur
                propre limite : 500 € pour le petit bricolage, 3 000 € pour l'assistance
                informatique, 5 000 € pour les petits travaux de jardinage.
              </p>
              <p className="mt-4">
                Exemple : un couple avec deux enfants à Saint-Georges-d'Orques paie 2 400 € de
                ménage en 2026. Le crédit d'impôt est de 1 200 €, remboursé même si le couple n'est
                pas imposable. Si vous comptiez faire tailler la haie ou programmer des heures de
                ménage en janvier, les régler en décembre avance le crédit d'une année.
              </p>
            </>
          ),
        },
        {
          title: "Garde d'enfant hors du domicile : jusqu'à 1 750 € par enfant",
          body: (
            <>
              <p>
                <strong>En bref :</strong> crèche, assistante maternelle ou garderie donnent droit à
                un crédit d'impôt de 50 % des frais, dans la limite de 3 500 € par enfant.
              </p>
              <p className="mt-4">
                L'enfant doit avoir moins de 6 ans au 1er janvier de l'année d'imposition : pour les
                frais de 2026, il doit être né à partir du 1er janvier 2020. Le crédit atteint au
                plus 1 750 € par enfant, ou 875 € en garde alternée. Un foyer qui a payé 3 000 € de
                crèche en 2026 récupère 1 500 €. Un acompte de 60 % est versé en janvier, le solde à
                l'été après la déclaration. Ici, le levier de fin d'année est surtout de ne pas
                oublier une facture de décembre au moment de déclarer.
              </p>
            </>
          ),
        },
        {
          title: "Ce qu'il vaut mieux éviter",
          body: (
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Signer en décembre un investissement « défiscalisant » sans l'avoir comparé : un
                avantage fiscal ne compense pas un mauvais placement.
              </li>
              <li>
                Verser sur un PER une somme dont vous aurez besoin dans les prochaines années.
              </li>
              <li>
                Déclarer un don sans reçu fiscal, ou des heures de ménage non déclarées : la
                réduction serait reprise en cas de contrôle.
              </li>
              <li>
                Attendre le 31 décembre au soir : un virement ou un don en ligne peut être daté du
                jour suivant.
              </li>
            </ul>
          ),
        },
        {
          title: "Faire le point avec le cabinet",
          body: (
            <>
              <p>
                Le cabinet Erkilic, installé à Juvignac, accompagne les particuliers de Montpellier
                et de l'Hérault sur leur déclaration de revenus, leurs revenus fonciers et leur
                LMNP. Un point en décembre permet de chiffrer ce que chaque levier vous rapporte
                réellement, à partir de votre situation. Voir notre{" "}
                <Link to="/pack/particulier" className="font-bold underline underline-offset-4">
                  pack particulier
                </Link>{" "}
                et le récapitulatif de la{" "}
                <Link
                  to="/actualites/declaration-revenus-2026"
                  className="font-bold underline underline-offset-4"
                >
                  déclaration de revenus
                </Link>
                .
              </p>
              <p className="mt-4">
                Le budget 2027 a été adopté par le Parlement le 18 décembre 2026 et soumis au
                Conseil constitutionnel : au 26 décembre, il n'était pas promulgué. Les règles
                ci-dessus restent celles de vos dépenses de 2026.
              </p>
            </>
          ),
        },
        {
          title: "Sources",
          body: (
            <p className="text-sm text-ink/70">
              <a
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F426"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr, fiche F426 : dons aux associations (vérifiée par
                Service-public.fr le 15 avril 2026)
              </a>
              ;{" "}
              <a
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr, fiche F34982 : plan d'épargne retraite (vérifiée le 12 octobre
                2026)
              </a>
              ;{" "}
              <a
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F12"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr, fiche F12 : emploi d'un salarié à domicile (vérifiée le 15 avril
                2026)
              </a>
              ;{" "}
              <a
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F8"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr, fiche F8 : frais de garde des enfants de moins de 6 ans (vérifiée
                le 15 avril 2026)
              </a>
              ;{" "}
              <a
                href="https://bofip.impots.gouv.fr/bofip/5873-PGP.html/identifiant=BOI-IR-RICI-250-30-20260706"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                BOFiP BOI-IR-RICI-250-30 : plafond de 2 000 € issu de l'article 28 de la loi n°
                2026-103 du 19 février 2026
              </a>
              . Fiches consultées le 29 novembre 2026. Les montants sont indicatifs et dépendent de
              votre situation.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Faire le point sur mon impôt",
        to: "/contact",
        sub: "Un rendez-vous en décembre pour décider avant le 31.",
      }}
    />
  ),
});
