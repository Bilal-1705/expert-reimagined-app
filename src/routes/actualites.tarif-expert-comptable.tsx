import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/tarif-expert-comptable";
const PUBLISHED = "2026-11-21";
const TITLE = "Prix d'un expert-comptable en 2026 : tarifs et devis";
const DESCRIPTION =
  "Prix d'un expert-comptable en 2026 : honoraires libres, fourchettes par statut, contenu du forfait et méthode pour comparer deux devis.";

const faq = [
  {
    q: "Combien coûte un expert-comptable par mois ?",
    a: "Il n'existe pas de prix unique. Les fourchettes publiées par les cabinets et les éditeurs vont d'environ 50 à 300 € HT par mois selon le statut et le volume d'activité. Au cabinet, un auto-entrepreneur se situe généralement entre 40 et 90 € HT par mois, une profession libérale en BNC entre 90 et 150 €, et une TPE avec bilan entre 150 et 400 €. Ces montants sont indicatifs : seul un devis fixe votre prix.",
  },
  {
    q: "Les tarifs des experts-comptables sont-ils réglementés ?",
    a: "Non. Les honoraires sont fixés librement entre le professionnel et son client, en fonction de la nature et de la difficulté de la mission. En revanche, la mission et les conditions financières doivent figurer dans un contrat écrit, le plus souvent une lettre de mission, signé avant le début des travaux.",
  },
  {
    q: "Un expert-comptable en ligne est-il toujours moins cher ?",
    a: "Souvent sur le prix affiché, pas toujours sur le coût réel. Les offres en ligne sont généralement moins chères pour un dossier simple, mais les options (conseil, rendez-vous, déclarations spécifiques) s'ajoutent vite. Comparez à périmètre égal, comme dans notre comparatif cabinet et expert-comptable en ligne.",
  },
  {
    q: "Le devis du cabinet est-il gratuit ?",
    a: "Oui. Le cabinet Erkilic Expertise Comptable établit un devis gratuit et sans engagement après un premier échange, sur la base de votre statut, de votre volume de pièces et des missions souhaitées.",
  },
  {
    q: "Peut-on déduire les honoraires d'expert-comptable ?",
    a: "Oui, pour une entreprise : les honoraires comptables sont une charge déductible du résultat, et la TVA qu'ils supportent est en principe récupérable. En micro-entreprise, aucune charge réelle n'est déduite puisque l'impôt se calcule avec un abattement forfaitaire : le coût du comptable n'est alors pas déductible.",
  },
  {
    q: "Mes honoraires peuvent-ils augmenter en cours de contrat ?",
    a: "Seulement dans les conditions prévues par la lettre de mission, par exemple une indexation annuelle si elle y est écrite, ou un avenant si votre activité change (embauche, nouvelle activité, hausse du volume de pièces). Lisez ce point avant de signer.",
  },
];

export const Route = createFileRoute("/actualites/tarif-expert-comptable")({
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
        { label: "Prix d'un expert-comptable" },
      ]}
      eyebrow="Actualités · Tarifs et honoraires"
      h1="Prix d'un expert-comptable en 2026 :"
      italic="ce que vous payez vraiment, et pourquoi"
      datePublished={PUBLISHED}
      intro={
        <>
          <p>
            Il n'y a pas de barème officiel : le prix d'un expert-comptable est libre, et il varie
            du simple au triple selon votre statut, le nombre de pièces à traiter et les missions
            demandées. Pour un indépendant ou une petite société, comptez de quelques dizaines à
            quelques centaines d'euros HT par mois.
          </p>
          <p className="mt-4">
            Cette page s'adresse aux créateurs et dirigeants de Montpellier, Juvignac et de
            l'Hérault qui veulent savoir à quoi s'attendre avant de demander un devis, et comment
            comparer deux offres sans se tromper de critère.
          </p>
        </>
      }
      sections={[
        {
          title: "Les honoraires sont libres, mais encadrés par une lettre de mission",
          body: (
            <>
              <p>
                <strong>En bref :</strong> aucun texte ne fixe le montant, mais tout doit être écrit
                avant de commencer.
              </p>
              <p className="mt-4">
                Selon le code de déontologie de la profession, les honoraires se fixent avec le
                client en tenant compte de l'importance et de la difficulté des diligences. L'Ordre
                des experts-comptables précise qu'il n'existe aucun encadrement légal du montant. En
                contrepartie, la mission doit être définie dans un contrat écrit, qui peut prendre
                la forme d'une lettre de mission : objet, périmètre, délais, conditions financières
                et durée.
              </p>
              <p className="mt-4">
                Concrètement, un cabinet sérieux ne vous facture rien qui ne figure pas dans ce
                document. C'est votre meilleure protection : exigez-le avant de remettre vos pièces.
              </p>
            </>
          ),
        },
        {
          title: "Quelles fourchettes de prix selon votre statut ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> de 40 € HT par mois pour un auto-entrepreneur à plus de
                150 € HT par mois pour une société avec bilan.
              </p>
              <p className="mt-4">
                Les chiffres circulant sur internet sont des estimations de cabinets et d'éditeurs,
                pas des données officielles, et ils ne concordent pas toujours. À titre de repère,
                les fourchettes publiées vont d'environ 50 à 300 € HT par mois selon le site Les
                Experts-Comptables, tandis qu'Indy avance environ 875 € HT par an pour une offre en
                ligne et 1 700 € HT par an pour un cabinet de proximité. Keobiz cite un taux horaire
                de 80 à 150 € HT pour les missions ponctuelles.
              </p>
              <p className="mt-4">
                Au cabinet, les honoraires courants se situent dans ces ordres de grandeur :
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>
                  <strong>Auto-entrepreneur :</strong> 40 à 90 € HT par mois, soit 480 à 1 080 € HT
                  par an (déclarations Urssaf, suivi du chiffre d'affaires, alerte sur les seuils de
                  TVA). Voir le{" "}
                  <Link
                    to="/pack/auto-entrepreneur"
                    className="font-bold underline underline-offset-4"
                  >
                    pack auto-entrepreneur
                  </Link>
                  .
                </li>
                <li>
                  <strong>Profession libérale en BNC :</strong> 90 à 150 € HT par mois, soit 1 080 à
                  1 800 € HT par an. Voir le{" "}
                  <Link
                    to="/pack/profession-liberale"
                    className="font-bold underline underline-offset-4"
                  >
                    pack profession libérale
                  </Link>
                  .
                </li>
                <li>
                  <strong>TPE avec bilan annuel :</strong> 150 à 400 € HT par mois, soit 1 800 à 4
                  800 € HT par an. Voir le{" "}
                  <Link to="/pack/pro" className="font-bold underline underline-offset-4">
                    pack pro
                  </Link>
                  .
                </li>
              </ul>
              <p className="mt-4">
                Ces montants restent indicatifs : le devis dépend de votre dossier réel. Un
                restaurant avec trois cents factures par mois ne coûte pas ce que coûte un
                consultant seul.
              </p>
            </>
          ),
        },
        {
          title: "Ce qui fait monter ou baisser le devis",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le volume de pièces, le régime fiscal et le niveau de
                conseil pèsent plus que la taille de l'entreprise.
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>
                  <strong>Le nombre d'écritures :</strong> une comptabilité tenue sur un logiciel
                  connecté à votre banque, avec vos factures déjà rangées, coûte moins cher qu'un
                  carton de tickets à saisir.
                </li>
                <li>
                  <strong>Le régime :</strong> micro, réel simplifié ou réel normal, TVA mensuelle
                  ou trimestrielle, impôt sur les sociétés : chaque obligation ajoute du travail.
                </li>
                <li>
                  <strong>Le social :</strong> dès le premier salarié, la paie ajoute un forfait par
                  bulletin.
                </li>
                <li>
                  <strong>Le conseil :</strong> un rendez-vous de pilotage par trimestre, un
                  arbitrage de rémunération ou une simulation de statut sont du temps d'expert, à
                  inclure ou non dans le forfait.
                </li>
                <li>
                  <strong>Les missions ponctuelles :</strong> création de société, modification
                  statutaire, contrôle fiscal ou reprise d'une comptabilité en retard se facturent
                  souvent à part.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "Cabinet de proximité ou expert-comptable en ligne : comparer à périmètre égal",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le prix affiché ne dit rien du périmètre ; comparez ce
                qui est inclus.
              </p>
              <p className="mt-4">
                Une offre en ligne se montre généralement plus économique pour un dossier standard,
                parce que le traitement est très automatisé. Un cabinet de proximité vaut surtout
                quand vous avez besoin d'un interlocuteur identifié, d'un conseil sur votre
                situation ou d'un rendez-vous en face à face à Juvignac. Les deux modèles ont leur
                public. Nous avons détaillé les différences dans le comparatif{" "}
                <Link
                  to="/comparatif/cabinet-vs-en-ligne"
                  className="font-bold underline underline-offset-4"
                >
                  cabinet ou expert-comptable en ligne
                </Link>
                , et le cabinet travaille aussi avec Pennylane pour combiner outil moderne et
                interlocuteur local.
              </p>
            </>
          ),
        },
        {
          title: "Exemple : deux devis à comparer",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le moins cher n'est pas le moins coûteux si une ligne
                manque.
              </p>
              <p className="mt-4">
                Imaginons un consultant en SASU. Le devis A annonce 90 € HT par mois, soit 1 080 €
                HT par an, mais sans le bilan ni la liasse fiscale, facturés 900 € HT à la clôture.
                Le devis B annonce 150 € HT par mois, soit 1 800 € HT par an, avec bilan, liasse,
                déclarations de TVA et deux rendez-vous. Le coût réel de A est de 1 980 € HT, celui
                de B de 1 800 € HT. Cet exemple est fictif et sert à montrer la méthode :
                additionnez tout ce que vous paierez sur douze mois, pas seulement la mensualité.
              </p>
            </>
          ),
        },
        {
          title: "Cinq questions à poser avant de signer",
          body: (
            <>
              <ol className="mt-3 list-decimal pl-6 space-y-2">
                <li>Le bilan, la liasse fiscale et la déclaration de TVA sont-ils inclus ?</li>
                <li>Combien de rendez-vous ou d'heures de conseil sont compris ?</li>
                <li>Qui est mon interlocuteur, et sous quel délai répond-il ?</li>
                <li>Le prix est-il indexé chaque année, et selon quelle règle ?</li>
                <li>Comment et quand puis-je résilier la lettre de mission ?</li>
              </ol>
              <p className="mt-4">
                Vous êtes déjà accompagné ? Voyez la procédure pour{" "}
                <Link
                  to="/actualites/changer-expert-comptable"
                  className="font-bold underline underline-offset-4"
                >
                  changer d'expert-comptable
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Les honoraires sont-ils déductibles ?",
          body: (
            <p>
              <strong>En bref :</strong> oui pour une société ou un régime réel, non pour une
              micro-entreprise. Les honoraires comptables sont une charge déductible du résultat,
              donc le coût net est inférieur au prix affiché. À l'impôt sur les sociétés au taux de
              15 %, 1 800 € HT d'honoraires diminuent l'impôt de 270 €. En micro-entreprise,
              l'abattement forfaitaire remplace les charges réelles : le comptable n'est pas
              déductible, ce qui rend la comparaison entre micro et réel moins évidente qu'il n'y
              paraît. Le simulateur de statut vous aide à trancher.
            </p>
          ),
        },
        {
          title: "Sources",
          body: (
            <p className="text-sm text-ink/70">
              <a
                href="https://www.legifrance.gouv.fr/codes/id/LEGISCTA000025599334"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Code de déontologie des professionnels de l'expertise comptable (Légifrance)
              </a>{" "}
              ;{" "}
              <a
                href="https://www.experts-comptables.fr/faq"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                FAQ de l'Ordre des experts-comptables
              </a>{" "}
              ;{" "}
              <a
                href="https://www.indy.fr/guide/tenue-comptable/expert-comptable-definition/tarif-expert-comptable/"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Indy : tarif d'un expert-comptable
              </a>{" "}
              ;{" "}
              <a
                href="https://les-experts-comptables.fr/ressources/combien-coute-expert-comptable"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Les Experts-Comptables : combien coûte un expert-comptable
              </a>{" "}
              ;{" "}
              <a
                href="https://www.keobiz.fr/fiches-pratiques/creation-dentreprise/quel-est-le-prix-dun-expert-comptable/"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Keobiz : prix d'un expert-comptable
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/actualites/A16250"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr (Entreprendre) : taux d'IS des PME
              </a>
              . Les fourchettes de prix de cette page sont indicatives : les tarifs des cabinets et
              des éditeurs cités sont des estimations publiées par eux, non des barèmes officiels,
              relevées en novembre 2026. Les chiffres du cabinet sont ceux de notre FAQ et varient
              selon votre situation.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Demander mon devis gratuit",
        to: "/contact",
        sub: "Un devis écrit, sans engagement, après un premier échange.",
      }}
    />
  ),
});
