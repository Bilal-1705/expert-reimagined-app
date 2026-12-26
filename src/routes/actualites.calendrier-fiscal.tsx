import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/calendrier-fiscal";
const PUBLISHED = "2026-12-26";
const TITLE = "Calendrier fiscal entreprise 2027 : toutes les dates";
const DESCRIPTION =
  "Calendrier fiscal d'entreprise 2027 : dates de TVA, d'acomptes d'IS, de liasse, de DAS2, de CFE et de CVAE, mois par mois, pour les TPE de l'Hérault.";

const LINK = "font-bold underline underline-offset-4";
const SOURCE = "underline underline-offset-4";

const faq = [
  {
    q: "Quelle est la prochaine échéance fiscale d'une entreprise créée en 2026 ?",
    a: "La déclaration initiale de CFE (formulaire 1447-C-SD) est à adresser au service des impôts des entreprises avant le 31 décembre 2026. Elle sert à établir la cotisation de 2027.",
  },
  {
    q: "Quelle est la date limite de la DAS2 en 2027 ?",
    a: "Le 4 mai 2027 pour les sommes versées en 2026, pour les entreprises à l'impôt sur le revenu et les sociétés qui clôturent au 31 décembre. Une société à l'impôt sur les sociétés à exercice décalé dispose de trois mois après sa clôture. Le dépôt par la DSN est possible jusqu'à la DSN d'avril.",
  },
  {
    q: "À partir de quel montant faut-il déclarer des honoraires en DAS2 ?",
    a: "Sont déclarées les sommes supérieures à 2 400 € versées dans l'année à un même bénéficiaire.",
  },
  {
    q: "Quand payer les acomptes d'impôt sur les sociétés en 2027 ?",
    a: "Pour un exercice clos au 31 décembre, les quatre acomptes sont dus les 15 mars, 15 juin, 15 septembre et 15 décembre 2027. Une société n'en verse pas si son impôt de référence est inférieur à 3 000 €, ni l'année de sa création.",
  },
  {
    q: "La TVA annuelle CA12 existe-t-elle encore en 2027 ?",
    a: "Seulement pour solder 2026. Le régime simplifié de TVA est supprimé au 1er janvier 2027, hors régime des exploitants agricoles. Pour un exercice clos au 31 décembre 2026, la dernière CA12 est due le 4 mai 2027, et les entreprises concernées déposent désormais des CA3.",
  },
  {
    q: "Que faire si une échéance tombe un week-end ?",
    a: "Elle est en général reportée au premier jour ouvré suivant, mais toutes les administrations n'appliquent pas la règle de la même façon. Fiez-vous à la date affichée dans votre espace professionnel impots.gouv.fr ou sur le site de l'Urssaf, et payez avant si vous avez un doute.",
  },
];

const months: { month: string; items: string[] }[] = [
  {
    month: "Avant le 31 décembre 2026",
    items: [
      "CFE : déclaration initiale 1447-C-SD pour une entreprise créée en 2026.",
      "Inventaire et collecte des pièces pour une clôture au 31 décembre.",
    ],
  },
  {
    month: "Janvier 2027",
    items: [
      "15 janvier : déclaration annuelle 2502 de taxe sur les salaires si la taxe de l'année précédente est inférieure à 4 000 €.",
      "15 au 24 janvier : CA3 de décembre ou du 4e trimestre, à la date propre à votre entreprise.",
      "En janvier : annexe 3310-A pour les taxes sur les véhicules utilisés en 2026, au régime réel normal de TVA.",
      "31 janvier : 2502 de taxe sur les salaires si la taxe dépasse 4 000 €, et chiffre d'affaires du 4e trimestre pour les micro-entrepreneurs (un dimanche en 2027).",
    ],
  },
  {
    month: "Mars et avril 2027",
    items: [
      "15 mars : 1er acompte d'impôt sur les sociétés.",
      "15 avril : relevé trimestriel de taxe sur les salaires (taxe de 4 000 à 10 000 €).",
      "30 avril : chiffre d'affaires du 1er trimestre des micro-entrepreneurs.",
    ],
  },
  {
    month: "Mai 2027",
    items: [
      "4 mai : déclaration de résultats d'un exercice clos au 31 décembre 2026 (19 mai en télédéclaration).",
      "4 mai : dernière CA12 de TVA, DAS2, 1447-M-SD de CFE, déclaration 1330-CVAE et solde 1329-DEF.",
      "18 mai : solde de l'impôt sur les sociétés (le 15 mai est un samedi, le 17 le lundi de Pentecôte).",
    ],
  },
  {
    month: "Juin à septembre 2027",
    items: [
      "Fin mai à mi-juin : acompte de CFE si la CFE de l'an passé dépassait 3 000 €.",
      "15 juin : 2e acompte d'IS et 1er acompte de CVAE.",
      "30 juin : fin du délai d'approbation des comptes d'une SARL ou EURL clôturant au 31 décembre.",
      "15 juillet : taxe sur les salaires, puis 31 juillet : 2e trimestre des micro-entrepreneurs (un samedi).",
      "1er septembre : émission obligatoire des factures électroniques pour les TPE, PME et micro-entreprises.",
      "15 septembre : 3e acompte d'IS et 2e acompte de CVAE.",
    ],
  },
  {
    month: "Octobre à décembre 2027",
    items: [
      "15 octobre : relevé trimestriel de taxe sur les salaires.",
      "31 octobre : 3e trimestre des micro-entrepreneurs (un dimanche).",
      "15 décembre : 4e acompte d'IS et solde de CFE.",
      "31 décembre : déclaration 1447-C-SD pour les créations de 2027.",
    ],
  },
];

export const Route = createFileRoute("/actualites/calendrier-fiscal")({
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
        { label: "Calendrier fiscal entreprise" },
      ]}
      eyebrow="Actualités · Fiscalité"
      h1="Calendrier fiscal entreprise 2027 :"
      italic="les échéances mois par mois"
      datePublished={PUBLISHED}
      intro={
        <>
          <p>
            Ce calendrier fiscal d'entreprise réunit les dates 2027 de la TVA, de l'impôt sur les
            sociétés, de la liasse, de la DAS2, de la CFE et de la CVAE. Entreprise créée en 2026 ?
            Une première date tombe le 31 décembre. Pour les autres, la journée la plus chargée est
            le 4 mai 2027.
          </p>
          <p className="mt-4">
            Les dates valent pour un exercice clos au 31 décembre. Elles s'adressent aux artisans,
            commerçants, indépendants et dirigeants de TPE de Montpellier, de Juvignac et de
            l'Hérault. Le budget 2027 a été adopté par le Parlement le 18 décembre 2026 et soumis au
            Conseil constitutionnel : au 26 décembre, il n'était pas promulgué. Nous mettrons cette
            page à jour s'il modifie une échéance.
          </p>
        </>
      }
      sections={[
        {
          title: "Les échéances fiscales 2027 mois par mois",
          body: (
            <>
              <p>
                <strong>En bref :</strong> trois rendez-vous pèsent le plus, le 4 mai, les quatre
                acomptes d'IS et le 15 décembre.
              </p>
              {months.map((m) => (
                <div key={m.month} className="mt-6">
                  <p className="font-bold">{m.month}</p>
                  <ul className="mt-2 list-disc pl-6 space-y-2">
                    {m.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="mt-4">
                Toutes les lignes ne vous concernent pas. Une micro-entreprise suit surtout ses
                déclarations à l'Urssaf et la CFE, une SASU à l'IS suit les acomptes, la liasse et
                ses comptes annuels.
              </p>
            </>
          ),
        },
        {
          title: "Dates de TVA en 2027 : la fin du régime simplifié",
          body: (
            <>
              <p>
                <strong>En bref :</strong> au 1er janvier 2027, il reste la franchise en base et le
                réel normal.
              </p>
              <p className="mt-4">
                Au réel normal, la CA3 se dépose et se paie entre le 15 et le 24 du mois qui suit la
                période. Le jour exact figure dans votre espace professionnel. La déclaration est
                trimestrielle jusqu'à 1 000 000 € de chiffre d'affaires (acquisitions taxables
                comprises) l'année précédente, sans dépasser 1 100 000 € dans l'année, et mensuelle
                au-delà ou sur demande.
              </p>
              <p className="mt-4">
                Exemple fictif. Un commerce de Juvignac qui a réalisé 400 000 € de chiffre
                d'affaires en 2026 et relevait du régime simplifié passe à la CA3 trimestrielle. Sa
                CA12 de 2026 reste due le 4 mai 2027, alors qu'il aura déjà commencé à déposer ses
                CA3 de 2027 : prévoyez la trésorerie. Le détail de notre accompagnement est sur la
                page{" "}
                <Link to="/services/fiscalite-tva" className={LINK}>
                  fiscalité et TVA
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Impôt sur les sociétés : acomptes, solde et liasse",
          body: (
            <>
              <p>
                <strong>En bref :</strong> 15 mars, 15 juin, 15 septembre, 15 décembre, puis le
                solde en mai de l'année suivante.
              </p>
              <p className="mt-4">
                Une société verse quatre acomptes trimestriels, sauf si son impôt de référence est
                inférieur à 3 000 € ou si elle vient d'être créée. Le solde d'un exercice clos le 31
                décembre est dû le 15 mai, reporté au 18 mai en 2027. La déclaration de résultats,
                elle, est attendue le 4 mai, portée au 19 mai en télédéclaration. Cela vaut aussi
                pour les entreprises au réel à l'impôt sur le revenu.
              </p>
              <p className="mt-4">
                Avant de déposer, il faut avoir bouclé les comptes : voyez la{" "}
                <Link to="/actualites/cloture-exercice-comptable" className={LINK}>
                  préparation de la clôture d'exercice
                </Link>
                . Pour agir sur le montant de l'impôt avant le 31 décembre, lisez{" "}
                <Link to="/actualites/optimisation-fiscale-fin-annee" className={LINK}>
                  l'optimisation fiscale de fin d'année
                </Link>
                . Les taux et mesures en vigueur en 2026 sont résumés dans notre page sur la{" "}
                <Link to="/actualites/loi-finances-2026" className={LINK}>
                  loi de finances 2026
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "DAS2 : la date limite et le seuil de 2 400 €",
          body: (
            <>
              <p>
                <strong>En bref :</strong> 4 mai 2027 pour les honoraires et commissions versés en
                2026, au-delà de 2 400 € par bénéficiaire.
              </p>
              <p className="mt-4">
                La DAS2 recense les honoraires, commissions, courtages et rémunérations du même type
                versés à des tiers. Les montants sont indiqués TTC quand le bénéficiaire est
                assujetti à la TVA. Une société à l'IS dont l'exercice est décalé la dépose dans les
                trois mois de la clôture, pour les sommes de l'année civile précédente. Le dépôt
                passe par l'espace tiers déclarants, par envoi de fichier ou par la DSN jusqu'à
                celle d'avril.
              </p>
              <p className="mt-4">
                Exemple fictif. Une entreprise de Montpellier a réglé 3 000 € à un consultant et 1
                800 € à un graphiste indépendant en 2026. Seul le premier montant dépasse le seuil.
                En cas d'oubli, une amende de 50 % des sommes non déclarées est prévue, et un dépôt
                hors délai est sanctionné de 150 €.
              </p>
            </>
          ),
        },
        {
          title: "CFE et CVAE : les dates des impôts locaux",
          body: (
            <>
              <p>
                <strong>En bref :</strong> CFE au 15 décembre, avec un éventuel acompte entre fin
                mai et mi-juin ; CVAE en mai, juin et septembre.
              </p>
              <p className="mt-4">
                La CFE se paie en une fois au plus tard le 15 décembre. Si la CFE de l'année
                précédente dépassait 3 000 €, un acompte de 50 % est demandé en amont, en général
                entre fin mai et la mi-juin. Exemple fictif : avec 4 200 € de CFE en 2026, comptez 2
                100 € d'acompte en 2027 puis le solde en décembre. La déclaration 1447-M-SD, pour
                signaler un changement, est attendue au 4 mai. Calcul, exonérations et cas local
                sont détaillés dans notre article sur la{" "}
                <Link to="/actualites/cfe-montpellier" className={LINK}>
                  CFE à Montpellier et Juvignac
                </Link>
                .
              </p>
              <p className="mt-4">
                La CVAE reste due en 2027 : sa suppression est prévue pour 2030. La déclaration
                1330-CVAE et le solde 1329-DEF sont à remettre pour le 4 mai, avec 15 jours de
                tolérance sur la 1330. Les acomptes du 15 juin et du 15 septembre ne concernent que
                les entreprises dont la CVAE de l'année précédente dépassait 1 500 €.
              </p>
            </>
          ),
        },
        {
          title: "Salaires, micro-entreprise et particuliers dirigeants",
          body: (
            <>
              <p>
                <strong>En bref :</strong> la taxe sur les salaires et l'Urssaf ont leur propre
                rythme.
              </p>
              <p className="mt-4">
                La taxe sur les salaires vise les employeurs qui ne sont pas soumis à la TVA sur la
                totalité ou presque de leur activité. Au-delà de 10 000 € par an, elle se verse
                chaque mois, dans les 15 jours qui suivent le mois écoulé. Entre 4 000 et 10 000 €,
                chaque trimestre. Pour la paie et les déclarations sociales, voyez notre{" "}
                <Link to="/services/social-juridique" className={LINK}>
                  pôle social et juridique
                </Link>
                .
              </p>
              <p className="mt-4">
                Les micro-entrepreneurs déclarent leur chiffre d'affaires à l'Urssaf chaque mois ou
                chaque trimestre, avant la fin du mois qui suit la période, même à 0 €. Côté foyer,
                les dates de la déclaration de revenus 2027 seront annoncées au printemps. La{" "}
                <Link to="/actualites/declaration-revenus-2026" className={LINK}>
                  déclaration de revenus 2026
                </Link>{" "}
                donne une idée du rythme. Pour l'émission des factures au 1er septembre, suivez
                notre page sur la{" "}
                <Link to="/actualites/facturation-electronique" className={LINK}>
                  facturation électronique
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Suivre ses échéances avec un cabinet à Juvignac",
          body: (
            <>
              <p>
                <strong>En bref :</strong> gardez seulement les échéances qui concernent votre
                statut.
              </p>
              <p className="mt-4">
                Notez chaque échéance avec une alerte dix jours avant, et prévoyez l'argent en même
                temps que la date. Le cabinet Erkilic Expertise Comptable, 29 bis rue du Poumpidou à
                Juvignac, où exerce Nazifé Erkilic, experte-comptable, établit le calendrier qui
                correspond à votre statut et prépare vos déclarations. Voir le{" "}
                <Link to="/pack/pro" className={LINK}>
                  pack artisans, commerçants et PME
                </Link>
                , le{" "}
                <Link to="/pack/profession-liberale" className={LINK}>
                  pack profession libérale
                </Link>{" "}
                ou le{" "}
                <Link to="/pack/auto-entrepreneur" className={LINK}>
                  pack auto-entrepreneur
                </Link>
                . Appelez le 09 72 54 07 71 ou écrivez via la{" "}
                <Link to="/contact" className={LINK}>
                  page contact
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Sources",
          body: (
            <p className="text-sm text-ink/70">
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23575"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                Impôt sur les sociétés
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23566"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                régimes de TVA
              </a>{" "}
              ;{" "}
              <a
                href="https://www.impots.gouv.fr/actualite/le-regime-simplifie-dimposition-la-tva-est-supprime-compter-du-1er-janvier-2027"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                suppression du régime simplifié de TVA (impots.gouv.fr)
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F31431"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                déclaration des honoraires DAS2
              </a>{" "}
              ;{" "}
              <a
                href="https://bofip.impots.gouv.fr/bofip/8661-PGP.html"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                BOFiP BOI-BIC-DECLA-30-70-20
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23547"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                CFE
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23546"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                CVAE
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F22576"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                taxe sur les salaires
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F22203"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                taxes sur les véhicules
              </a>{" "}
              ;{" "}
              <a
                href="https://www.justice.fr/fiche/micro-entrepreneur-declarer-chiffre-affaires"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                déclaration du chiffre d'affaires en micro-entreprise
              </a>
              . Sources consultées le 26 décembre 2026. Les dates 2027 résultent de l'application
              des règles au calendrier ; les exemples chiffrés sont fictifs. La date affichée dans
              votre espace professionnel prime.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Établir mon calendrier fiscal",
        to: "/contact",
        sub: "Un premier échange gratuit pour lister les échéances de votre entreprise.",
      }}
    />
  ),
});
