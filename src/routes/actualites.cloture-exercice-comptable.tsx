import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/cloture-exercice-comptable";
const PUBLISHED = "2026-12-12";
const TITLE = "Clôture d'exercice comptable : pièces et dates 2027";
const DESCRIPTION =
  "Clôture d'exercice comptable au 31 décembre 2026 : inventaire, pièces à fournir à l'expert-comptable, date de la liasse fiscale et dépôt des comptes.";

const LINK = "font-bold underline underline-offset-4";
const SOURCE = "underline underline-offset-4";

const faq = [
  {
    q: "Qu'est-ce que la clôture d'un exercice comptable ?",
    a: "C'est l'arrêté des comptes à la date de fin d'exercice. On contrôle les soldes, on fait l'inventaire, on passe les écritures de fin de période, puis on établit le bilan, le compte de résultat et, le cas échéant, l'annexe. La liasse fiscale est préparée à partir de ces comptes.",
  },
  {
    q: "Quelle est la date limite de la liasse fiscale pour une clôture au 31 décembre 2026 ?",
    a: "La règle est le deuxième jour ouvré qui suit le 1er mai, soit le mardi 4 mai 2027. La télédéclaration ouvre un délai supplémentaire de 15 jours calendaires, ce qui mène au 19 mai 2027. Vérifiez la date dans votre espace professionnel sur impots.gouv.fr.",
  },
  {
    q: "L'inventaire de fin d'année est-il obligatoire ?",
    a: "Oui, pour les commerçants et les sociétés tenus à une comptabilité d'engagement : l'existence et la valeur des actifs et des passifs doivent être contrôlées par inventaire au moins une fois tous les douze mois. Cela couvre le stock, mais aussi les immobilisations, les créances, les dettes, la banque et la caisse.",
  },
  {
    q: "Quelles pièces fournir à l'expert-comptable pour le bilan ?",
    a: "Les relevés bancaires jusqu'au 31 décembre, les factures de vente et d'achat, l'inventaire du stock, les tableaux d'emprunts, les contrats signés dans l'année, les éléments de paie, et la liste des factures à recevoir ou à établir.",
  },
  {
    q: "Quand faut-il approuver puis déposer les comptes ?",
    a: "En SARL et en EURL, l'approbation intervient dans les six mois de la clôture. En SAS et SASU, le délai est fixé par les associés, six mois en pratique. Le dépôt au greffe se fait dans le mois qui suit l'approbation, ou dans les deux mois par voie électronique.",
  },
  {
    q: "Une micro-entreprise doit-elle clôturer un exercice ?",
    a: "Le micro-entrepreneur n'établit pas de bilan ni de liasse fiscale. Il tient un livre des recettes, et un registre des achats pour les activités de vente, et déclare son chiffre d'affaires. La procédure décrite ici concerne les entreprises au régime réel et les sociétés.",
  },
];

export const Route = createFileRoute("/actualites/cloture-exercice-comptable")({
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
        { label: "Clôture d'exercice comptable" },
      ]}
      eyebrow="Actualités · Comptabilité"
      h1="Clôture d'exercice comptable :"
      italic="les pièces, l'inventaire et les dates à tenir"
      datePublished={PUBLISHED}
      intro={
        <>
          <p>
            La clôture d'exercice comptable se prépare avant le 31 décembre et se termine au
            printemps. En décembre, vous rassemblez les pièces et vous organisez l'inventaire. En
            début d'année, le cabinet révise les comptes. Pour un exercice clos le 31 décembre 2026,
            la liasse fiscale part au plus tard en mai 2027, puis viennent l'approbation et le dépôt
            des comptes.
          </p>
          <p className="mt-4">
            Cette page est écrite pour les dirigeants de TPE, les artisans, les commerçants et les
            indépendants au régime réel à Montpellier, à Juvignac et dans l'Hérault. Vous créez
            votre société ? Voyez{" "}
            <Link to="/actualites/quand-creer-son-entreprise" className={LINK}>
              la durée du premier exercice
            </Link>
            .
          </p>
        </>
      }
      sections={[
        {
          title: "Qu'est-ce que la clôture d'un exercice comptable ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> on arrête les comptes à une date, puis on vérifie que
                chaque solde correspond à la réalité.
              </p>
              <p className="mt-4">
                L'exercice dure en général douze mois. Beaucoup d'entreprises le calent sur l'année
                civile, mais vos statuts peuvent prévoir une autre date, par exemple le 30 juin. La
                clôture consiste à enregistrer les dernières opérations, à contrôler les comptes, à
                passer les écritures d'inventaire et à établir les comptes annuels : bilan, compte
                de résultat et annexe quand elle est exigée.
              </p>
              <p className="mt-4">
                La liasse fiscale est autre chose. C'est le jeu de formulaires envoyé à
                l'administration, préparé à partir de ces comptes. La déclaration de résultats d'une
                société à l'impôt sur les sociétés, d'un commerçant au réel ou d'un titulaire de BNC
                ne contient pas les mêmes tableaux.
              </p>
            </>
          ),
        },
        {
          title: "Inventaire de fin d'année : quoi compter et comment",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le stock, mais aussi tout ce qui figure au bilan.
              </p>
              <p className="mt-4">
                Un commerçant contrôle au moins une fois tous les douze mois, par inventaire,
                l'existence et la valeur de ses actifs et de ses passifs (article L123-12 du code de
                commerce). Si vous vendez des marchandises ou transformez des matières, comptez le
                stock à la date de clôture ou tout près, avec une trace écrite des ajustements entre
                le jour du comptage et le 31 décembre.
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>préparez une liste par référence, avec la quantité et le coût d'achat ;</li>
                <li>isolez les articles abîmés, périmés ou invendables et notez pourquoi ;</li>
                <li>ne comptez pas les marchandises en dépôt qui ne vous appartiennent pas ;</li>
                <li>faites dater et signer la feuille par la personne qui a compté ;</li>
                <li>relevez la caisse en espèces le dernier jour d'ouverture ;</li>
                <li>
                  pointez les immobilisations : un matériel vendu, volé ou mis au rebut doit sortir
                  des comptes.
                </li>
              </ul>
              <p className="mt-4">
                Exemple fictif. Une boutique de Montpellier démarre 2026 avec 18 000 € de stock et
                compte 23 500 € au 31 décembre, au coût d'achat. L'écart de 5 500 € est la variation
                de stock : ces achats ne sont pas encore vendus, ils ne pèsent donc pas sur le
                résultat de 2026. Un stock saisi « à peu près » déforme directement la marge. Les
                métiers concernés trouveront le détail de notre accompagnement sur la page{" "}
                <Link to="/secteur/artisans-commercants" className={LINK}>
                  artisans et commerçants
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Pièces à fournir à l'expert-comptable",
          body: (
            <>
              <p>
                <strong>En bref :</strong> tout ce qui prouve un solde au 31 décembre, plus les
                événements de l'année que la banque ne montre pas.
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>
                  relevés de tous les comptes bancaires, cartes et plateformes de paiement jusqu'au
                  31 décembre ;
                </li>
                <li>
                  factures de vente et d'achat, y compris celles reçues sur votre plateforme agréée
                  de facturation électronique ;
                </li>
                <li>inventaire signé et état de caisse ;</li>
                <li>tableaux d'amortissement des emprunts et contrats de crédit-bail ;</li>
                <li>
                  factures d'acquisition et de cession de matériel, de véhicules ou de travaux ;
                </li>
                <li>
                  bail, assurances, contrats signés ou résiliés dans l'année, subventions reçues ;
                </li>
                <li>
                  éléments de paie de décembre, congés non pris et primes décidées mais pas encore
                  versées ;
                </li>
                <li>clients en retard, en litige ou en procédure collective ;</li>
                <li>litiges en cours : salarié, fournisseur, client, administration.</li>
              </ul>
              <p className="mt-4">
                Envoyez les pièces en une fois, rangées par mois, avec une courte note sur les
                mouvements inhabituels : apport personnel, achat payé avec une carte privée,
                remboursement à un associé. Ces trois lignes évitent souvent une série d'e-mails en
                mars.
              </p>
            </>
          ),
        },
        {
          title: "Factures à cheval sur deux années : le rattachement",
          body: (
            <>
              <p>
                <strong>En bref :</strong> une charge ou un produit appartient à l'exercice qu'il
                concerne, pas à la date du paiement.
              </p>
              <p className="mt-4">
                Cela vaut pour la comptabilité d'engagement. Quatre listes suffisent à la plupart
                des petites entreprises :
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>
                  factures à recevoir : livraison ou prestation reçue en 2026, facture en 2027 ;
                </li>
                <li>factures à établir : travail livré en 2026, pas encore facturé ;</li>
                <li>charges payées d'avance pour 2027 ;</li>
                <li>produits encaissés ou facturés d'avance pour une prestation de 2027.</li>
              </ul>
              <p className="mt-4">
                Exemple fictif. Une assurance de 1 200 € réglée le 1er octobre 2026 couvre douze
                mois. Trois mois concernent 2026, soit 300 €. Les 900 € restants sont enregistrés en
                charges constatées d'avance et basculent sur 2027. Une dépense du dirigeant pour
                lui-même, elle, n'a rien à faire dans les charges de la société : signalez-la.
              </p>
            </>
          ),
        },
        {
          title: "Liasse fiscale : quelle date limite en 2027 ?",
          body: (
            <>
              <p>
                <strong>En bref :</strong> 4 mai 2027, portés au 19 mai avec le délai de
                télédéclaration, pour une clôture au 31 décembre 2026.
              </p>
              <p className="mt-4">
                Quand l'exercice se termine le 31 décembre, la déclaration de résultats est due le
                deuxième jour ouvré qui suit le 1er mai. Le 1er mai 2027 tombe un samedi : la date
                est donc le mardi 4 mai. Les entreprises qui télédéclarent ont 15 jours calendaires
                de plus, soit le mercredi 19 mai 2027. La même règle s'applique à l'impôt sur les
                sociétés et aux résultats des entreprises au réel à l'impôt sur le revenu.
              </p>
              <p className="mt-4">
                Pour une autre date de clôture, une société à l'impôt sur les sociétés dispose de
                trois mois, avec le même délai supplémentaire de télédéclaration. Une clôture au 30
                juin 2027 mène par exemple à fin septembre, puis à la mi-octobre.
              </p>
              <p className="mt-4">
                Côté paiement, le solde de l'impôt sur les sociétés d'un exercice clos le 31
                décembre est dû le 15 mai de l'année suivante. En 2027, le 15 mai est un samedi :
                contrôlez la date reportée dans votre espace professionnel. Pour les autres
                clôtures, le solde se paie au plus tard le 15 du quatrième mois qui suit.
              </p>
            </>
          ),
        },
        {
          title: "TVA : la dernière CA12 pour les entreprises au régime simplifié",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le régime simplifié de TVA disparaît au 1er janvier 2027,
                et la clôture 2026 donne lieu à la dernière déclaration annuelle.
              </p>
              <p className="mt-4">
                Si vous déposiez une CA12, celle de l'exercice 2026 est à envoyer au plus tard le 4
                mai 2027 pour un exercice clos le 31 décembre 2026. Pour un exercice clos entre
                janvier et novembre 2027, le délai est de trois mois après la clôture. Vous passez
                en parallèle au réel normal avec la déclaration CA3 : trimestrielle jusqu'à 1 000
                000 € de chiffre d'affaires (acquisitions taxables comprises) l'année précédente,
                sans dépasser 1 100 000 € dans l'année, mensuelle au-delà ou sur demande. Les
                premières déclarations de 2027 arrivent donc pendant que vous préparez encore votre
                bilan. Les exploitants agricoles gardent leur régime propre. Plus de détails sur
                notre page{" "}
                <Link to="/services/fiscalite-tva" className={LINK}>
                  fiscalité et TVA
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Approbation et dépôt des comptes : le calendrier complet",
          body: (
            <>
              <p>
                <strong>En bref :</strong> la liasse envoyée, la société doit encore faire approuver
                ses comptes et les déposer.
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2">
                <li>
                  <strong>Jusqu'au 31 décembre 2026 :</strong> collecte des pièces, inventaire,
                  relevé de caisse.
                </li>
                <li>
                  <strong>Janvier à mars 2027 :</strong> envoi du dossier au cabinet, questions,
                  révision des comptes.
                </li>
                <li>
                  <strong>4 mai, ou 19 mai 2027 en télédéclaration :</strong> déclaration de
                  résultats.
                </li>
                <li>
                  <strong>30 juin 2027 :</strong> fin du délai de six mois pour approuver les
                  comptes en SARL et EURL (usage courant en SAS et SASU, selon les statuts).
                </li>
                <li>
                  <strong>Ensuite :</strong> dépôt au greffe dans le mois de l'approbation, ou dans
                  les deux mois par voie électronique, sur le guichet des formalités des
                  entreprises.
                </li>
              </ul>
              <p className="mt-4">
                Le défaut de dépôt expose à une amende de 1 500 €, portée à 3 000 € en cas de
                récidive, et le président du tribunal de commerce peut ordonner le dépôt sous
                astreinte. Les micro-entreprises et petites entreprises en société peuvent demander
                la confidentialité de tout ou partie de leurs comptes au moment du dépôt. Si vous
                prévoyez de vous verser des dividendes, l'approbation est aussi l'étape qui le
                permet : voir{" "}
                <Link to="/actualites/salaire-ou-dividendes-sasu" className={LINK}>
                  salaire ou dividendes en SASU
                </Link>
                . Les autres dates de l'année sont réunies dans le{" "}
                <Link to="/actualites/calendrier-fiscal" className={LINK}>
                  calendrier fiscal 2027
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Faire clôturer ses comptes à Juvignac",
          body: (
            <p>
              Le cabinet Erkilic Expertise Comptable, 29 bis rue du Poumpidou à Juvignac, reçoit les
              entreprises de l'ouest de Montpellier et de l'Hérault. Nazifé Erkilic,
              experte-comptable, et le cabinet prennent en charge la{" "}
              <Link to="/services/comptabilite" className={LINK}>
                révision, le bilan et la liasse fiscale
              </Link>
              . Artisans, commerçants et PME peuvent regarder le{" "}
              <Link to="/pack/pro" className={LINK}>
                pack pro
              </Link>
              , les praticiens et consultants le{" "}
              <Link to="/pack/profession-liberale" className={LINK}>
                pack profession libérale
              </Link>
              . Vous changez de cabinet pour ce bilan ? Voici la{" "}
              <Link to="/actualites/changer-expert-comptable" className={LINK}>
                procédure de reprise de dossier
              </Link>
              . Appelez le 09 72 54 07 71 ou écrivez-nous via la{" "}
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
                href="https://www.impots.gouv.fr/professionnel/resultat-imposable-limpot-sur-le-revenu-ir-ou-limpot-sur-les-societes"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                impots.gouv.fr : déclaration de résultats à l'IR ou à l'IS
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F23575"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                Service-public.fr : impôt sur les sociétés
              </a>{" "}
              ;{" "}
              <a
                href="https://www.impots.gouv.fr/actualite/le-regime-simplifie-dimposition-la-tva-est-supprime-compter-du-1er-janvier-2027"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                impots.gouv.fr : suppression du régime simplifié de TVA
              </a>{" "}
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/vosdroits/F31214"
                className={SOURCE}
                rel="noopener noreferrer"
              >
                Service-public.fr : dépôt des comptes annuels d'une société
              </a>{" "}
              ; article L123-12 du code de commerce. Sources consultées le 12 décembre 2026. Les
              dates du 4 et du 19 mai 2027 résultent de l'application de la règle au calendrier
              2027, les exemples chiffrés sont fictifs.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Préparer ma clôture",
        to: "/contact",
        sub: "Un premier échange gratuit pour fixer la liste des pièces et le calendrier.",
      }}
    />
  ),
});
