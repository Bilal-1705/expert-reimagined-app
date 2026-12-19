import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/quand-creer-son-entreprise";
const PUBLISHED = "2026-12-19";
const TITLE = "Quand créer son entreprise : décembre ou janvier ?";
const DESCRIPTION =
  "Créer son entreprise en décembre ou en janvier : premier exercice, CFE, seuils micro au prorata, ACRE. Les critères pour choisir sa date à Montpellier.";

const LINK = "font-bold underline underline-offset-4";
const SOURCE = "underline underline-offset-4";

const faq = [
  {
    q: "Vaut-il mieux créer son entreprise en décembre ou en janvier ?",
    a: "Il n'y a pas de meilleur mois universel. Janvier donne un exercice de douze mois propre et décale d'un an le calendrier de la CFE. Décembre se justifie si le projet est prêt, si vous avez besoin de facturer ou d'ouvrir un compte tout de suite, ou si vous voulez prolonger le premier exercice sur la fin d'année suivante. Le bon choix dépend de votre statut et de la date où vous aurez vos premiers clients.",
  },
  {
    q: "Quelle est la durée du premier exercice d'une société ?",
    a: "Le premier exercice peut durer moins ou plus de 12 mois, dans la limite de 24 mois d'après Service-public. Une société créée en décembre 2026 peut ainsi clore son premier exercice le 31 décembre 2026 (quelques jours), ou le 31 décembre 2027 (environ 13 mois). Le second choix évite un bilan sur une période presque vide.",
  },
  {
    q: "Une entreprise créée en décembre paie-t-elle la CFE ?",
    a: "Non pour l'année de création : l'entreprise est exonérée de CFE jusqu'au 31 décembre de l'année de sa création. Sa base d'imposition est ensuite réduite de moitié l'année suivante. Créer en décembre 2026 amène donc une première CFE à base réduite dès 2027, alors qu'une création en janvier 2027 repousse cette échéance à 2028.",
  },
  {
    q: "Le seuil de chiffre d'affaires de la micro-entreprise est-il réduit la première année ?",
    a: "Oui, si l'activité est créée en cours d'année, le seuil est calculé au prorata du nombre de jours d'existence de l'entreprise : seuil de l'année multiplié par le nombre de jours, divisé par 365. Une prestation de services créée le 15 décembre 2026 dispose ainsi d'un seuil de 83 600 × 17 / 365, soit environ 3 894 € pour 2026.",
  },
  {
    q: "L'ACRE se demande-t-elle au moment de la création ?",
    a: "Elle n'est plus automatique depuis le 1er janvier 2026 : il faut la demander à l'Urssaf dans les 60 jours qui suivent le début d'activité ou l'immatriculation. Une création en fin d'année ne change pas ce délai, mais prévoyez la démarche avant les fêtes pour ne pas la laisser passer.",
  },
  {
    q: "Peut-on choisir librement sa date de début d'activité ?",
    a: "Vous la déclarez au guichet des formalités, elle doit correspondre à la réalité : premier acte d'exploitation, première facture ou ouverture au public. Elle conditionne le point de départ des cotisations sociales, de la TVA et du calcul des seuils. Le cabinet la fixe avec vous avant le dépôt du dossier.",
  },
];

export const Route = createFileRoute("/actualites/quand-creer-son-entreprise")({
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
        { label: "Quand créer son entreprise" },
      ]}
      eyebrow="Actualités · Création d'entreprise"
      h1="Quand créer son entreprise :"
      italic="décembre ou janvier, ce que change la date"
      datePublished={PUBLISHED}
      intro={
        <>
          <p>
            Il n'existe pas de mois idéal pour créer son entreprise, mais la date change trois
            choses : la durée du premier exercice, le calendrier de la CFE et le seuil de chiffre
            d'affaires de la première année. Fin décembre, la question se pose à beaucoup de futurs
            dirigeants : lancer le dossier avant le 31 ou attendre janvier ?
          </p>
          <p className="mt-4">
            Cette page est écrite pour les créateurs de Montpellier, de Juvignac et de l'Hérault.
            Elle traite de la date, pas du choix du statut, pour lequel nous avons un{" "}
            <Link to="/creation-entreprise/sasu-eurl-ei" className={LINK}>
              guide dédié
            </Link>
            .
          </p>
        </>
      }
      sections={[
        {
          title: "Quel est le meilleur moment pour créer son entreprise ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le meilleur moment est celui où votre projet est prêt,
                avec des premiers clients en vue. La date ne doit pas précipiter un dossier
                incomplet.
              </p>
              <p className="mt-4">
                Cela dit, un calcul simple aide à trancher. Créer en janvier donne en général une
                première année pleine, des comptes lisibles et un calendrier fiscal décalé d'un an.
                Créer en décembre permet de démarrer tout de suite, mais la première année fiscale
                ne compte que quelques jours. Les sections suivantes détaillent ce que cela change
                en pratique.
              </p>
            </>
          ),
        },
        {
          title: "Le premier exercice : quelques jours ou treize mois ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> pour une société, le premier exercice peut être plus
                court ou plus long que douze mois.
              </p>
              <p className="mt-4">
                Selon{" "}
                <a
                  href="https://www.justice.fr/fiche/choisir-date-cloture-exercice-comptable"
                  className={SOURCE}
                  rel="noopener noreferrer"
                >
                  justice.fr
                </a>
                , le premier exercice peut durer moins ou plus de 12 mois, dans la limite de 24
                mois. Pour une société immatriculée le 15 décembre 2026, deux options se présentent.
                Soit vous clôturez le 31 décembre 2026 : l'exercice dure dix-sept jours et il faudra
                pourtant établir des comptes pour cette période. Soit vous clôturez le 31 décembre
                2027 : le premier exercice dure environ treize mois, avec un seul bilan, une seule
                liasse fiscale et un seul dépôt de comptes.
              </p>
              <p className="mt-4">
                Dans la majorité des cas, la seconde option est plus simple et moins coûteuse. Elle
                suppose de le prévoir dans les statuts avant l'immatriculation. Pour savoir ce qui
                attend votre première clôture, lisez notre page sur la{" "}
                <Link to="/actualites/cloture-exercice-comptable" className={LINK}>
                  clôture d'exercice comptable
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "La CFE : un an de décalage entre décembre et janvier",
          body: (
            <>
              <p>
                <strong>En bref :</strong> la CFE est due à partir de l'année qui suit la création,
                avec une base réduite de moitié la première fois.
              </p>
              <p className="mt-4">
                D'après{" "}
                <a
                  href="https://entreprendre.service-public.gouv.fr/vosdroits/F23547"
                  className={SOURCE}
                  rel="noopener noreferrer"
                >
                  Service-public (fiche F23547)
                </a>
                , une entreprise est exonérée de CFE l'année de sa création, uniquement jusqu'au 31
                décembre de l'année en cours, puis sa base d'imposition est réduite de moitié
                l'année suivante. Le calendrier se lit donc ainsi :
              </p>
            </>
          ),
          bullets: [
            "Création en décembre 2026 : exonération pour 2026, base réduite de moitié en 2027, CFE pleine à partir de 2028.",
            "Création en janvier 2027 : exonération pour 2027, base réduite de moitié en 2028, CFE pleine à partir de 2029.",
            "Écart : une création en décembre fait arriver la première CFE un an plus tôt. Le montant reste modeste au démarrage, mais il est à prévoir dans votre trésorerie.",
          ],
        },
        {
          title: "Micro-entreprise : un seuil réduit la première année",
          body: (
            <>
              <p>
                <strong>En bref :</strong> si vous créez en cours d'année, le plafond de chiffre
                d'affaires est calculé au prorata des jours d'existence.
              </p>
              <p className="mt-4">
                Selon{" "}
                <a
                  href="https://entreprendre.service-public.gouv.fr/vosdroits/F23267"
                  className={SOURCE}
                  rel="noopener noreferrer"
                >
                  Service-public (fiche F23267)
                </a>
                , la première année le seuil se calcule ainsi : seuil de l'année multiplié par le
                nombre de jours d'existence, divisé par 365. Le seuil de 2026 pour une activité de
                prestation de services est de 83 600 €. Une micro-entreprise de services créée le 15
                décembre 2026 existe 17 jours en 2026 : son seuil proratisé est de 83 600 × 17 /
                365, soit environ 3 894 € pour 2026. À partir de la seconde année, le seuil complet
                s'applique.
              </p>
              <p className="mt-4">
                Pour une création en décembre, le seuil proratisé est très bas, mais il ne pèse que
                si vous encaissez du chiffre d'affaires dès les premiers jours. Si vos premières
                factures arrivent en janvier, c'est surtout le calendrier des déclarations Urssaf
                qui compte. Nos pages sur les{" "}
                <Link to="/actualites/micro-entreprise-seuils-tva-2026" className={LINK}>
                  seuils de la micro-entreprise
                </Link>{" "}
                et le{" "}
                <Link to="/pack/auto-entrepreneur" className={LINK}>
                  pack auto-entrepreneur
                </Link>{" "}
                détaillent la suite.
              </p>
            </>
          ),
        },
        {
          title: "La date de début d'activité et les premières cotisations",
          body: (
            <>
              <p>
                <strong>En bref :</strong> la date de début d'activité que vous déclarez doit être
                réelle, car elle sert de point de départ à plusieurs obligations.
              </p>
              <p className="mt-4">
                Elle conditionne le début des cotisations sociales, de la TVA et le calcul des
                seuils de l'année. Mieux vaut ne pas la fixer au 1er décembre « pour gagner du temps
                » si vous n'avez ni client ni facture avant janvier. Côté ACRE, la demande se fait à
                l'Urssaf dans les 60 jours, comme nous le détaillons dans notre guide des{" "}
                <Link to="/creation-entreprise/aides-locales-montpellier" className={LINK}>
                  aides à la création d'entreprise à Montpellier
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Décembre ou janvier : le comparatif en un coup d'œil",
          bullets: [
            "Créer en décembre si : le projet est prêt, vous devez facturer ou signer un bail tout de suite, ou vous voulez un premier exercice qui court jusqu'au 31 décembre 2027.",
            "Créer en janvier si : vous voulez un exercice de douze mois sans période d'amorçage, décaler la CFE d'un an et éviter de déclarer un chiffre d'affaires proratisé sur quelques jours.",
            "Dans les deux cas : prévoyez la date de clôture du premier exercice dans les statuts, la demande d'ACRE sous 60 jours et un prévisionnel de trésorerie sur les premiers mois.",
          ],
        },
        {
          title: "À Montpellier et dans l'Hérault : le calendrier pratique",
          body: (
            <>
              <p>
                Le dépôt du dossier se fait en ligne sur le guichet des formalités d'entreprises.
                Entre les statuts, l'annonce légale pour une société, l'ouverture du compte et
                l'immatriculation, comptez quelques jours ouvrés, d'autant plus que les fêtes de fin
                d'année ralentissent les délais. Si vous visez une immatriculation avant le 31
                décembre, lancez le dossier dès maintenant.
              </p>
              <p className="mt-4">
                Le cabinet, installé à Juvignac, prépare ce dossier avec les créateurs de
                Montpellier et de la métropole : choix du statut, statuts, date de clôture,
                prévisionnel et demande d'ACRE. Le{" "}
                <Link to="/pack/createur" className={LINK}>
                  pack Créateur d'entreprise
                </Link>{" "}
                regroupe ces étapes, et la page{" "}
                <Link to="/creation-entreprise/juvignac" className={LINK}>
                  création d'entreprise à Juvignac
                </Link>{" "}
                présente le déroulé complet.
              </p>
            </>
          ),
        },
        {
          title: "Sources",
          body: (
            <p className="text-sm text-ink/70">
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23267"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                Service-public.fr : régime fiscal de la micro-entreprise
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23547"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                Service-public.fr : cotisation foncière des entreprises
              </a>{" "}
              ;{" "}
              <a
                href="https://www.justice.fr/fiche/choisir-date-cloture-exercice-comptable"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                justice.fr : choisir la date de clôture de l'exercice comptable
              </a>
              . Sources consultées le 19 décembre 2026. Les exemples de dates et de seuils sont
              calculés à partir de ces règles et ne remplacent pas une étude de votre dossier.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Lancer ma création",
        to: "/contact",
        sub: "Un premier échange gratuit pour choisir la date, le statut et la clôture du premier exercice.",
      }}
    />
  ),
});
