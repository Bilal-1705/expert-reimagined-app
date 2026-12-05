import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/changer-expert-comptable";
const PUBLISHED = "2026-12-05";
const TITLE = "Changer d'expert-comptable : la procédure pas à pas";
const DESCRIPTION =
  "Changer d'expert-comptable en fin d'exercice ou en cours d'année : préavis, courrier, reprise du dossier et documents à récupérer à Montpellier.";

const LINK = "font-bold underline underline-offset-4";

const faq = [
  {
    q: "Peut-on changer d'expert-comptable en cours d'année ?",
    a: "Oui. Aucun texte n'impose d'attendre la clôture de l'exercice. Ce sont les conditions de résiliation de votre lettre de mission qui fixent la date à laquelle vous pouvez partir : préavis, échéance et éventuelle reconduction. La fin d'exercice reste le moment le plus simple pour passer le relais.",
  },
  {
    q: "Quel préavis faut-il respecter pour changer d'expert-comptable ?",
    a: "Celui qui est écrit dans votre lettre de mission. Le code de déontologie ne fixe pas de durée. Un préavis de trois mois est fréquent, mais seul votre contrat fait foi. Relisez la clause de durée, la tacite reconduction et la forme exigée pour la résiliation.",
  },
  {
    q: "Qui récupère les documents auprès de l'ancien cabinet ?",
    a: "Le nouveau cabinet informe votre ancien expert-comptable avant d'accepter la mission, comme le code de déontologie le lui impose. Avec votre accord, l'ancien cabinet aide ensuite à la transmission du dossier. Demandez tout de même vous-même la liste des éléments à remettre, par écrit.",
  },
  {
    q: "Que se passe-t-il s'il reste des honoraires impayés ?",
    a: "Le nouvel expert-comptable doit s'efforcer d'obtenir la preuve que les honoraires dus à son prédécesseur ont été payés avant de commencer. Si vous contestez une facture, il vous propose par écrit de recourir à la conciliation ou à l'arbitrage organisés par l'Ordre.",
  },
  {
    q: "L'ancien cabinet peut-il garder mon dossier ?",
    a: "Il peut envisager de retenir les travaux qu'il a effectués et qui n'ont pas été payés. Le code de déontologie lui impose alors d'en informer le président du conseil régional de l'Ordre. Réglez les sommes non contestées et signalez par écrit celles que vous contestez.",
  },
  {
    q: "Faut-il justifier sa décision auprès de l'ancien expert-comptable ?",
    a: "Une explication courte et courtoise facilite la passation, mais l'essentiel est de respecter les formes et les délais de votre lettre de mission. Si le contrat prévoit des conditions particulières pour une résiliation anticipée, lisez-les avant d'envoyer votre courrier.",
  },
];

export const Route = createFileRoute("/actualites/changer-expert-comptable")({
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
        { label: "Changer d'expert-comptable" },
      ]}
      eyebrow="Actualités · Reprise de dossier"
      h1="Changer d'expert-comptable :"
      italic="la procédure, de la lettre de mission à la reprise du dossier"
      datePublished={PUBLISHED}
      intro={
        <>
          <p>
            Vous pouvez changer d'expert-comptable à tout moment de l'année, à condition de
            respecter ce que prévoit votre lettre de mission pour y mettre fin. La démarche tient en
            cinq étapes : relire le contrat, choisir le nouveau cabinet, résilier par écrit, laisser
            les deux professionnels se parler et vérifier que le dossier est complet.
          </p>
          <p className="mt-4">
            Cette page s'adresse aux dirigeants et indépendants de Montpellier, de Juvignac et de
            l'Hérault, en particulier à ceux dont l'exercice se clôture au 31 décembre.
          </p>
        </>
      }
      sections={[
        {
          title: "Peut-on changer de comptable en cours d'année ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> oui, mais la date de départ dépend de votre contrat.
              </p>
              <p className="mt-4">
                Un expert-comptable travaille avec un contrat écrit qui définit sa mission,
                généralement appelé lettre de mission. C'est ce document qui indique la durée de
                l'engagement, la manière dont il se renouvelle et les conditions pour le résilier.
                Aucun article du code de déontologie ne vous oblige à attendre la clôture.
              </p>
              <p className="mt-4">
                Deux moments se prêtent à un changement. En fin d'exercice, l'ancien cabinet termine
                les comptes de l'année et le nouveau démarre sur une période neuve : le partage des
                tâches est net. En cours d'année, la reprise demande de se mettre d'accord sur une
                date d'arrêté : qui saisit jusqu'à quand, qui dépose la prochaine déclaration de
                TVA, qui établit les bulletins de paie du mois.
              </p>
              <p className="mt-4">
                Si votre exercice se termine le 31 décembre 2026, le plus courant est de confier le
                bilan 2026 à l'ancien cabinet et la tenue 2027 au nouveau. Écrivez ce partage noir
                sur blanc, pour qu'aucune déclaration ne tombe entre les deux.
              </p>
            </>
          ),
        },
        {
          title: "Étape 1 : relire la lettre de mission et calculer le préavis",
          body: (
            <>
              <p>
                <strong>En bref :</strong> quatre clauses à repérer avant toute démarche.
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>la durée de la mission et sa date anniversaire ;</li>
                <li>la reconduction, souvent tacite d'un exercice sur l'autre ;</li>
                <li>le préavis et son point de départ ;</li>
                <li>
                  la forme demandée (lettre recommandée avec avis de réception, par exemple) et les
                  sommes prévues en cas de rupture avant le terme.
                </li>
              </ul>
              <p className="mt-4">
                Exemple fictif. Une SARL de Juvignac clôture au 31 décembre. Sa lettre de mission se
                reconduit chaque année et prévoit un préavis de trois mois avant la fin de
                l'exercice. Pour partir au 31 décembre 2027, la gérante doit faire parvenir sa
                résiliation au plus tard le 30 septembre 2027. Envoyée en novembre, la même lettre
                risque de reporter le départ à la fin de 2028. Vos dates peuvent être différentes :
                reportez celle de votre contrat dans votre agenda dès aujourd'hui.
              </p>
              <p className="mt-4">
                Vous ne retrouvez pas votre lettre de mission ? Demandez-en une copie au cabinet par
                e-mail avant d'engager la suite.
              </p>
            </>
          ),
        },
        {
          title: "Étape 2 : choisir le nouveau cabinet avant de résilier",
          body: (
            <>
              <p>
                <strong>En bref :</strong> ne restez pas un seul mois sans personne pour suivre vos
                échéances.
              </p>
              <p className="mt-4">
                Rencontrez le futur cabinet avec votre lettre de mission actuelle, votre dernier
                bilan et la liste de ce qui vous a manqué. Vérifiez qu'il est inscrit à l'Ordre des
                experts-comptables, demandez qui sera votre interlocuteur et sur quel logiciel vous
                travaillerez. Le budget se discute à ce stade ; notre page sur le{" "}
                <Link to="/actualites/tarif-expert-comptable" className={LINK}>
                  prix d'un expert-comptable
                </Link>{" "}
                explique comment comparer deux devis.
              </p>
              <p className="mt-4">
                Le périmètre dépend de votre activité. Un artisan ou un commerçant regardera la paie
                et la TVA (voir le{" "}
                <Link to="/pack/pro" className={LINK}>
                  pack artisans, commerçants et PME
                </Link>
                ), un praticien ou un consultant la déclaration en BNC (voir le{" "}
                <Link to="/pack/profession-liberale" className={LINK}>
                  pack profession libérale
                </Link>
                ). Si vous tenez à garder votre outil, posez la question tout de suite : le cabinet
                travaille par exemple{" "}
                <Link to="/expert-comptable-pennylane" className={LINK}>
                  sur Pennylane
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Étape 3 : résilier par écrit, avec un courrier simple",
          body: (
            <>
              <p>
                <strong>En bref :</strong> une page suffit, avec une date de fin et la liste des
                éléments attendus.
              </p>
              <p className="mt-4">
                Voici une trame à adapter à votre contrat, à envoyer sous la forme qu'il prévoit :
              </p>
              <blockquote className="mt-4 border-l-2 border-ink/30 pl-5 text-ink/75">
                <p>
                  Objet : résiliation de la lettre de mission du [date]. Madame, Monsieur, je vous
                  informe que je mets fin à la mission que vous assurez pour [nom de l'entreprise,
                  SIREN], conformément à l'article [numéro] de notre lettre de mission. La mission
                  prendra fin le [date], à l'issue du préavis. Je vous remercie de préciser par
                  écrit les travaux que vous réaliserez jusqu'à cette date, les sommes restant dues
                  et les modalités de remise de mon dossier à mon prochain expert-comptable.
                  Cordialement, [signature].
                </p>
              </blockquote>
              <p className="mt-4">
                Conservez la preuve d'envoi et de réception. Pendant le préavis, continuez à
                transmettre vos pièces et à régler les honoraires prévus : la mission court
                toujours.
              </p>
            </>
          ),
        },
        {
          title: "Étape 4 : la reprise de dossier entre les deux cabinets",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le nouvel expert-comptable prévient l'ancien avant
                d'accepter, c'est une obligation.
              </p>
              <p className="mt-4">
                L'article 163 du code de déontologie encadre le remplacement d'un confrère. Le
                professionnel appelé à prendre la suite ne peut accepter la mission qu'après en
                avoir informé son prédécesseur. Il s'assure aussi que votre demande n'a pas pour but
                d'échapper à l'application des lois.
              </p>
              <p className="mt-4">
                Lorsque des honoraires sont dus à l'ancien cabinet en vertu d'un accord régulier, le
                nouveau doit s'efforcer d'obtenir la justification de leur paiement avant de
                commencer. À défaut, il saisit le président du conseil régional de l'Ordre et vous
                fait part de ses réserves. Si vous contestez ces honoraires, il vous propose par
                écrit la conciliation ou l'arbitrage de l'Ordre. Avec votre accord, le prédécesseur
                favorise la transmission du dossier.
              </p>
              <p className="mt-4">
                Concernant la rétention : l'expert-comptable qui envisage de conserver les travaux
                qu'il a effectués, faute de paiement, doit en informer le président du conseil
                régional (article 168). Un solde réglé, ou une contestation écrite et argumentée,
                évite que la passation s'enlise.
              </p>
              <p className="mt-4">
                De votre côté, le nouveau cabinet vous demandera de quoi vous identifier (pièce
                d'identité du dirigeant, extrait d'immatriculation, statuts à jour), comme l'exigent
                les règles de lutte contre le blanchiment.
              </p>
            </>
          ),
        },
        {
          title: "Étape 5 : les documents et les accès à récupérer",
          body: (
            <>
              <p>
                <strong>En bref :</strong> demandez les comptes, les fichiers et les accès, puis
                cochez la liste.
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>les derniers bilans, comptes de résultat, annexes et liasses fiscales ;</li>
                <li>la balance, le grand livre et les journaux de l'exercice en cours ;</li>
                <li>
                  le fichier des écritures comptables (FEC) de chaque exercice, que l'administration
                  réclame en cas de contrôle ;
                </li>
                <li>le tableau des immobilisations et des amortissements, les emprunts ;</li>
                <li>les déclarations de TVA et d'impôt déposées, les acomptes versés ;</li>
                <li>
                  les bulletins de paie, les DSN et le registre du personnel si vous avez des
                  salariés ;
                </li>
                <li>les procès-verbaux d'assemblée et les statuts à jour ;</li>
                <li>
                  les accès et mandats : espace professionnel des impôts, Urssaf, banque connectée,
                  logiciel de comptabilité et de facturation.
                </li>
              </ul>
              <p className="mt-4">
                Un point récent mérite une vérification. Depuis le 1er septembre 2026, toutes les
                entreprises doivent pouvoir recevoir des factures électroniques par une plateforme
                agréée. Si la vôtre a été ouverte par l'intermédiaire de l'ancien cabinet,
                demandez-vous qui détient le contrat et comment la conserver ou la remplacer sans
                interruption. Le calendrier complet est sur notre page{" "}
                <Link to="/actualites/facturation-electronique" className={LINK}>
                  facturation électronique
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Combien de temps garder les documents repris ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> dix ans pour la comptabilité, et la durée fiscale
                s'allonge elle aussi.
              </p>
              <p className="mt-4">
                Changer de cabinet ne vous décharge pas de la conservation : c'est votre entreprise
                qui doit pouvoir présenter ses pièces. Les livres, registres et pièces
                justificatives comptables se conservent dix ans à compter de la clôture de
                l'exercice (article L123-22 du code de commerce).
              </p>
              <p className="mt-4">
                Pour le contrôle fiscal, le délai était de six ans. La loi n° 2026-534 du 25 juin
                2026 contre les fraudes sociales et fiscales le porte à dix ans pour les documents
                dont le délai de conservation expire après le 1er janvier 2027. Concrètement, avant
                de vider un carton d'archives à l'occasion du changement, vérifiez deux fois.
              </p>
            </>
          ),
        },
        {
          title: "Quel calendrier si vous clôturez au 31 décembre ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> en décembre, la priorité est de savoir qui fait le bilan.
              </p>
              <ol className="mt-3 list-decimal pl-6 space-y-2">
                <li>
                  <strong>Cette semaine :</strong> relire la lettre de mission et noter la prochaine
                  date limite de résiliation.
                </li>
                <li>
                  <strong>Avant la clôture :</strong> rencontrer le nouveau cabinet et préparer
                  l'inventaire comme d'habitude, quel que soit celui qui arrêtera les comptes.
                </li>
                <li>
                  <strong>Début 2027 :</strong> fixer par écrit la répartition entre bilan 2026,
                  déclarations de janvier et tenue de la nouvelle année.
                </li>
                <li>
                  <strong>Après le dépôt de la liasse 2026 :</strong> récupérer les fichiers
                  définitifs et fermer les accès qui ne servent plus.
                </li>
              </ol>
              <p className="mt-4">
                Si votre préavis est déjà dépassé pour cette année, rien n'empêche de préparer le
                changement pour la prochaine échéance, ou de demander à l'ancien cabinet un accord
                écrit pour une fin anticipée. Il n'est pas tenu de l'accepter.
              </p>
            </>
          ),
        },
        {
          title: "Reprendre votre dossier à Juvignac",
          body: (
            <p>
              Le cabinet Erkilic Expertise Comptable est installé au 29 bis rue du Poumpidou, à
              Juvignac, aux portes de l'ouest de Montpellier. Lors d'un premier échange, nous lisons
              avec vous votre lettre de mission, listons les éléments à récupérer et proposons une
              date de reprise réaliste. Nous informons ensuite votre ancien cabinet, vérifions les
              derniers comptes et prenons le relais sur la{" "}
              <Link to="/services/comptabilite" className={LINK}>
                comptabilité, le bilan et la liasse fiscale
              </Link>
              . Vous pouvez nous joindre au 09 72 54 07 71 ou via la{" "}
              <Link to="/contact" className={LINK}>
                page contact
              </Link>
              .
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
                Code de déontologie des professionnels de l'expertise comptable (Légifrance),
                articles 151, 163 et 168 du décret n° 2012-432
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F10029"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr : délais de conservation des documents des entreprises
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/actualites/A18906"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr : conservation des documents fiscaux portée à 10 ans
              </a>{" "}
              ;{" "}
              <a
                href="https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                economie.gouv.fr : la facturation électronique pour les entreprises
              </a>
              . Sources consultées le 5 décembre 2026. La trame de courrier et l'exemple de dates
              sont indicatifs : votre lettre de mission prévaut.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Parler de ma reprise de dossier",
        to: "/contact",
        sub: "Un premier échange gratuit pour préparer la passation.",
      }}
    />
  ),
});
