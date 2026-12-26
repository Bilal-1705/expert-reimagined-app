import { createFileRoute, Link } from "@tanstack/react-router";
import { ContentPage, articleJsonLd, faqJsonLd } from "@/components/site/ContentPage";

const SITE = "https://erkilic.fr";
const PATH = "/actualites/optimisation-fiscale-fin-annee";
const PUBLISHED = "2026-11-14";
const UPDATED = "2026-12-26";
const TITLE = "Optimisation fiscale fin d'année : que faire avant le 31/12";
const DESCRIPTION =
  "Optimisation fiscale de fin d'année : investissements, charges à rattacher, mécénat, rémunération du dirigeant. Les leviers licites avant la clôture.";

const faq = [
  {
    q: "Peut-on réduire son impôt sur les sociétés après le 31 décembre ?",
    a: "Pas par un achat ou une dépense : ce qui compte, c'est la date à laquelle le bien est acquis ou la charge engagée. En revanche, l'inventaire des stocks, les provisions et les charges à payer se règlent à la clôture, donc jusqu'à l'arrêté des comptes. Pour une clôture au 31 décembre, les décisions d'investissement et de dépenses doivent être prises avant cette date.",
  },
  {
    q: "Acheter du matériel en décembre fait-il baisser l'impôt de l'année ?",
    a: "Oui, mais modestement. L'amortissement se calcule au prorata du temps de détention : un bien acquis en décembre ne génère qu'un mois d'amortissement sur l'exercice. Seuls les petits équipements d'une valeur unitaire d'au plus 500 € HT peuvent, par tolérance, être passés en charge immédiatement. N'achetez jamais un bien uniquement pour des raisons fiscales : l'économie d'impôt reste inférieure à la dépense.",
  },
  {
    q: "Ces conseils valent-ils pour une micro-entreprise ?",
    a: "En grande partie non. La micro-entreprise ne déduit pas de charges réelles : l'impôt se calcule avec un abattement forfaitaire sur le chiffre d'affaires. Les leviers de cet article visent les entreprises à l'impôt sur les sociétés ou soumises à un régime réel (EURL, SASU, SARL, SAS, entreprise individuelle au réel). Si vous hésitez sur votre régime, faites le point avec le simulateur de statut.",
  },
  {
    q: "Peut-on se verser plus de dividendes pour payer moins d'impôt ?",
    a: "Non, c'est généralement l'inverse. Les dividendes sont versés après impôt sur les sociétés, puis taxés au prélèvement forfaitaire de 31,4 % depuis le 1er janvier 2026. L'arbitrage entre salaire et dividendes dépend de votre situation, pas d'une règle fiscale universelle. Le cabinet le chiffre avec vous avant la clôture.",
  },
  {
    q: "Le PLF 2027 change-t-il ces règles pour la clôture 2026 ?",
    a: "Le budget 2027 a été adopté par le Parlement le 18 décembre 2026 et soumis au Conseil constitutionnel : au 26 décembre, il n'était pas promulgué. Ses mesures ne s'appliquent qu'une fois la loi votée et promulguée, et souvent aux exercices ouverts après le 1er janvier 2027. Pour une clôture au 31 décembre 2026, ce sont les règles en vigueur qui comptent. Le cabinet surveille le texte et met cette page à jour si une mesure touche l'exercice en cours.",
  },
];

export const Route = createFileRoute("/actualites/optimisation-fiscale-fin-annee")({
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
        { label: "Optimisation fiscale de fin d'année" },
      ]}
      eyebrow="Actualités · Fiscalité des entreprises"
      h1="Optimisation fiscale de fin d'année :"
      italic="les leviers à actionner avant le 31 décembre"
      datePublished={PUBLISHED}
      dateModified={UPDATED}
      intro={
        <>
          <p>
            Si votre exercice se clôture le 31 décembre, vous avez jusqu'à cette date pour agir sur
            le résultat imposable de 2026. Les leviers existent, mais ils sont plus étroits qu'on ne
            le dit : dépenser un euro pour économiser quelques centimes d'impôt n'est jamais une
            bonne affaire. L'objectif est de rattacher chaque charge à la bonne année, de profiter
            des dispositifs que vous auriez utilisés de toute façon, et de préparer la rémunération
            du dirigeant.
          </p>
          <p className="mt-4">
            Cette page s'adresse aux dirigeants de TPE et PME de Montpellier, Juvignac et de
            l'Hérault, à l'impôt sur les sociétés ou au réel. Elle ne remplace pas un point avec
            votre expert-comptable, car la bonne décision dépend toujours de votre résultat de
            l'année.
          </p>
        </>
      }
      sections={[
        {
          title: "Commencer par une estimation du résultat de l'année",
          body: (
            <>
              <p>
                <strong>En bref :</strong> sans résultat provisoire, impossible de savoir si une
                optimisation est utile, et surtout combien elle rapporte.
              </p>
              <p className="mt-4">
                Demandez une situation intermédiaire arrêtée fin octobre ou fin novembre, avec une
                projection à la clôture. Pour une société à l'IS, le taux réduit de 15 % s'applique
                jusqu'à 42 500 € de bénéfice si la société remplit les conditions (chiffre
                d'affaires inférieur à 10 millions d'euros, capital entièrement libéré et détenu à
                75 % au moins par des personnes physiques), puis 25 % au-delà. Un bénéfice proche de
                ce seuil est précisément le cas où le calendrier des dépenses compte le plus.
              </p>
              <p className="mt-4">
                À l'inverse, si l'exercice est déficitaire, rien ne sert d'accélérer les charges :
                le déficit se reporte, mais il ne produit aucune économie immédiate.
              </p>
            </>
          ),
        },
        {
          title: "Investir avant la clôture : l'amortissement au prorata",
          body: (
            <>
              <p>
                <strong>En bref :</strong> un équipement acheté en décembre ne se déduit presque pas
                sur l'exercice en cours, parce que l'amortissement suit le temps de détention.
              </p>
              <p className="mt-4">
                En amortissement dégressif, le taux linéaire est multiplié par un coefficient de
                1,25 (durée d'utilisation de 3 ou 4 ans), 1,75 (5 ou 6 ans) ou 2,25 (plus de 6 ans).
                La première annuité est calculée au prorata du nombre de mois, à partir du premier
                jour du mois d'acquisition. Exemple : un matériel neuf de 10 000 € HT amorti sur 5
                ans donne un taux dégressif de 35 %, soit 3 500 € par an. Acquis en décembre, il
                ouvre un seul mois, soit environ 292 € de déduction sur 2026. À 15 % d'impôt sur les
                sociétés, l'économie ne dépasse pas 44 €.
              </p>
              <p className="mt-4">
                Conclusion : investissez parce que l'équipement vous sert, pas pour le fisc. Si
                l'achat est déjà prévu, le faire avant le 31 décembre plutôt qu'en janvier avance
                simplement la déduction d'un exercice. Le régime dégressif a ses conditions (biens
                neufs, durée d'utilisation minimale) : le cabinet les vérifie avant de retenir ce
                mode d'amortissement.
              </p>
              <p className="mt-4">
                Pour les petits équipements, la tolérance administrative permet de passer en charge
                immédiate les biens dont la valeur unitaire ne dépasse pas 500 € HT (petit matériel,
                mobilier de bureau, logiciels). Au-delà, ou si vous fractionnez artificiellement une
                facture, le bien doit être immobilisé.
              </p>
            </>
          ),
        },
        {
          title: "Rattacher chaque charge à la bonne année",
          body: (
            <>
              <p>
                <strong>En bref :</strong> le résultat d'un exercice reflète les charges de cet
                exercice, qu'elles soient payées ou non, et c'est là que se trouvent le plus souvent
                les oublis.
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  <strong>Factures non parvenues :</strong> une prestation reçue en décembre dont la
                  facture n'arrive qu'en janvier doit être provisionnée en charges à payer sur
                  l'exercice.
                </li>
                <li>
                  <strong>Charges constatées d'avance :</strong> un abonnement ou une assurance
                  payés en décembre pour 2027 ne se déduisent pas sur 2026 pour la part qui couvre
                  l'année suivante.
                </li>
                <li>
                  <strong>Stocks :</strong> l'inventaire physique au 31 décembre évite de majorer ou
                  de minorer le résultat. Les stocks dépréciés ou obsolètes se provisionnent.
                </li>
                <li>
                  <strong>Créances clients douteuses :</strong> un client en procédure collective ou
                  manifestement insolvable justifie une provision, sous réserve de pouvoir la
                  documenter.
                </li>
              </ul>
              <p className="mt-4">
                Un dossier de clôture bien préparé vaut mieux qu'une astuce. Nous détaillons les
                pièces à réunir dans notre page{" "}
                <Link
                  to="/services/comptabilite"
                  className="font-bold underline underline-offset-4"
                >
                  comptabilité
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Mécénat : une réduction d'impôt pour l'entreprise",
          body: (
            <>
              <p>
                <strong>En bref :</strong> un don à un organisme d'intérêt général ouvre droit à une
                réduction d'impôt de 60 % du montant versé, dans une limite annuelle.
              </p>
              <p className="mt-4">
                La réduction est de 60 % des versements, retenus dans la limite de 20 000 € ou de 5
                pour mille du chiffre d'affaires hors taxes, selon le montant le plus élevé. Elle
                passe à 40 % pour la fraction des dons qui dépasse 2 millions d'euros. L'excédent
                au-delà du plafond se reporte sur les cinq exercices suivants. Un don de 1 000 €
                coûte donc 400 € une fois la réduction imputée. Conservez le reçu de l'organisme et
                faites le don avant la clôture de l'exercice pour qu'il compte cette année.
              </p>
              <p className="mt-4">
                Réservez ce levier à une démarche que vous auriez faite sans l'avantage fiscal : 60
                % de réduction ne rend pas un don gratuit.
              </p>
              <p className="mt-4">
                Pour vos dons personnels, vos versements sur un PER ou l'emploi à domicile, voir
                notre guide{" "}
                <Link
                  to="/actualites/reduire-impots-avant-31-decembre"
                  className="font-bold underline underline-offset-4"
                >
                  réduire ses impôts avant le 31 décembre
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          title: "Dirigeant : rémunération, dividendes et acompte",
          body: (
            <>
              <p>
                <strong>En bref :</strong> la rémunération se fixe avant la clôture ; les dividendes
                se votent après, mais l'arbitrage se prépare maintenant.
              </p>
              <p className="mt-4">
                Le salaire du dirigeant de société se règle mois par mois, donc ce qui n'est pas
                versé d'ici décembre n'entre pas dans les charges de 2026. Les dividendes, eux,
                supportent depuis le 1er janvier 2026 un prélèvement forfaitaire de 31,4 %, après
                impôt sur les sociétés. Le choix entre salaire, dividendes ou mélange des deux est
                détaillé dans notre guide{" "}
                <Link
                  to="/actualites/salaire-ou-dividendes-sasu"
                  className="font-bold underline underline-offset-4"
                >
                  salaire ou dividendes en SASU
                </Link>
                . La dispense de l'acompte de 12,8 % sur les dividendes se demande à l'établissement
                payeur avant le 30 novembre de l'année qui précède le versement : pour les
                dividendes de 2027, cette date est passée ; pour ceux de 2028, la demande est à
                faire avant le 30 novembre 2027.
              </p>
            </>
          ),
        },
        {
          title: "Ce qu'il vaut mieux éviter",
          body: (
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Acheter pour « dépenser avant l'impôt » : la dépense dépasse toujours l'économie.
              </li>
              <li>
                Antidater une facture ou déplacer une charge d'un exercice à l'autre sans
                justification : c'est un redressement garanti en cas de contrôle.
              </li>
              <li>
                Faire passer des dépenses personnelles en frais de société : l'abus de bien social
                est un risque pénal pour le dirigeant.
              </li>
              <li>
                Appliquer sans vérification un conseil lu en ligne : micro-entreprise, EI au réel,
                SASU et EURL n'ont pas les mêmes règles.
              </li>
            </ul>
          ),
        },
        {
          title: "Un point de clôture avec le cabinet",
          body: (
            <>
              <p>
                Le cabinet Erkilic, à Juvignac, propose chaque automne un rendez-vous de fin d'année
                : estimation du résultat, décisions à prendre avant le 31 décembre, rémunération du
                dirigeant. Voir aussi nos pages{" "}
                <Link
                  to="/services/fiscalite-tva"
                  className="font-bold underline underline-offset-4"
                >
                  fiscalité et TVA
                </Link>{" "}
                et{" "}
                <Link
                  to="/actualites/loi-finances-2026"
                  className="font-bold underline underline-offset-4"
                >
                  loi de finances 2026
                </Link>
                .
              </p>
              <p className="mt-4">
                Le budget 2027 a été adopté par le Parlement le 18 décembre 2026 et soumis au
                Conseil constitutionnel : au 26 décembre, il n'était pas promulgué. La clôture de
                décembre 2026 se prépare avec les règles en vigueur.
              </p>
            </>
          ),
        },
        {
          title: "Sources",
          body: (
            <p className="text-sm text-ink/70">
              <a
                href="https://bofip.impots.gouv.fr/bofip/4699-PGP.html"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                BOFiP BOI-BIC-AMT-20-20-30 : amortissement dégressif, coefficients et première
                annuité (consulté le 14 novembre 2026)
              </a>
              ;{" "}
              <a
                href="https://bofip.impots.gouv.fr/bofip/1841-PGP.html"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                BOFiP BOI-BIC-CHG-20-30-10 : tolérance des 500 € HT
              </a>
              ;{" "}
              <a
                href="https://www.economie.gouv.fr/entreprises/mecenat-dons-entreprise"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Bercy Infos Entreprises : mécénat et réduction d'impôt
              </a>
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/actualites/A16250"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr (Entreprendre) : taux réduit d'IS des PME
              </a>
              ;{" "}
              <a
                href="https://entreprendre.service-public.gouv.fr/actualites/A18796"
                className="underline underline-offset-4"
                rel="noopener noreferrer"
              >
                Service-public.fr (Entreprendre) : évolution du PFU
              </a>
              . Les montants sont indicatifs et varient selon votre situation.
            </p>
          ),
        },
      ]}
      faq={faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
      cta={{
        label: "Préparer ma clôture",
        to: "/contact",
        sub: "Un point de fin d'année pour décider avant le 31 décembre.",
      }}
    />
  ),
});
