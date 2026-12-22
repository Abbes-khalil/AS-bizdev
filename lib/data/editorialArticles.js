/**
 * Articles written for the site itself (not ingested from LinkedIn), in
 * French, English and Arabic. They are merged with the Supabase rows by
 * lib/data/articles.js and follow the same Article shape. Kept in the
 * repository because the Supabase `articles` table has no Arabic column.
 * @type {import("@/lib/data/articles").Article[]}
 */
export const EDITORIAL_ARTICLES = [
  {
    "key": "commercial-export-recruter-ou-externaliser",
    "slug": {
      "fr": "commercial-export-recruter-ou-externaliser",
      "en": "in-house-or-outsourced-export-sales",
      "ar": "commercial-export-recruter-ou-externaliser"
    },
    "status": "published",
    "publishedAt": "2026-10-30",
    "author": "Stéphane Allain",
    "image": null,
    "source": {
      "type": "manual",
      "url": null
    },
    "themes": [
      "export"
    ],
    "zones": [
      "africa"
    ],
    "countries": [],
    "fr": {
      "title": "Commercial export : le recruter ou l'externaliser, comment trancher ?",
      "preview": "Recruter un commercial export ou externaliser la fonction : les cas où chaque option tient, et les outils de contrôle à exiger dans les deux situations.",
      "content": [
        {
          "type": "highlight",
          "text": "**Ce n'est pas une question de statut. C'est une question de marché, de chiffre et de contrôle.**"
        },
        {
          "type": "paragraph",
          "text": "**Recruter un commercial export** se justifie quand le chiffre d'affaires de la zone paie déjà un poste à temps plein et que quelqu'un chez vous sait le piloter. **Externaliser** devient le bon choix quand ce chiffre reste à construire, ou quand le marché demande un réseau que vous n'avez pas encore. Dans les 2 cas, **le même contrôle s'impose**."
        },
        {
          "type": "heading",
          "text": "En bref"
        },
        {
          "type": "list",
          "items": [
            "**Le recrutement tient** quand la zone amortit le poste, qu'un manager export l'encadre et que vous pouvez attendre les premiers résultats.",
            "**L'externalisation tient** quand il faut d'abord trouver du marché, des décideurs et des distributeurs, avant de financer une structure.",
            "**La proximité ne garantit pas le contrôle.** Un pipeline, des prévisions et des comptes rendus, si.",
            "**Sur l'Afrique francophone**, chaque marché se travaille séparément : Tunisie, Maroc, Côte d'Ivoire ou Sénégal n'ont ni les mêmes décideurs, ni les mêmes circuits."
          ]
        },
        {
          "type": "heading",
          "text": "Recruter : ce que vous gagnez, et ce qu'il faut déjà avoir"
        },
        {
          "type": "paragraph",
          "text": "Un commercial salarié dédié à une zone **travaille entièrement pour vous**. Il connaît vos produits en profondeur, porte votre culture auprès des distributeurs, et ce qu'il construit reste chez vous."
        },
        {
          "type": "paragraph",
          "text": "Encore faut-il que le poste soit tenable. Un commercial export expérimenté représente **un investissement important**, déplacements compris. Il lui faut aussi du temps pour signer ses premières commandes sur un marché qu'il découvre. En Afrique et au Moyen-Orient, **le réseau local pèse lourd dans ce délai** : celui qui doit d'abord trouver les bons distributeurs part de plus loin que celui qui les connaît déjà."
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **le recrutement est une bonne décision quand 3 conditions sont réunies.**"
        },
        {
          "type": "list",
          "items": [
            "**Le chiffre d'affaires de la zone amortit le poste.**",
            "**Quelqu'un en interne sait piloter une activité export.**",
            "**Vous avez le temps d'attendre les premiers résultats.**"
          ]
        },
        {
          "type": "heading",
          "text": "Externaliser : quand il faut d'abord trouver du marché"
        },
        {
          "type": "paragraph",
          "text": "Notre métier n'est pas de trouver de la sous-traitance. **Il est de trouver du marché** : les décideurs, les donneurs d'ordre et les distributeurs qui achèteront vos produits."
        },
        {
          "type": "paragraph",
          "text": "Team France Export, le dispositif public d'accompagnement à l'international, décrit les situations où l'externalisation des forces commerciales export a du sens ([source](https://www.teamfrance-export.fr/services/externalisation-de-la-prospection1?codeProgramme=PE002_PROGRAMME_REGION&region=entreprisespaysdelaloire&issmap=true)). Entre autres, les entreprises qui :"
        },
        {
          "type": "list",
          "items": [
            "**n'ont pas encore le chiffre d'affaires export** pour amortir un directeur export à plein temps ;",
            "**veulent dédier une ressource à un pays ou une région** sans y avoir encore le chiffre qui la paierait ;",
            "**veulent des forces de vente opérationnelles rapidement**, sans un long recrutement ;",
            "**préfèrent se concentrer sur leur production** et sur les marchés qu'elles maîtrisent déjà."
          ]
        },
        {
          "type": "paragraph",
          "text": "La même page rappelle ce qu'un contrat d'externalisation doit fixer : **les rôles de chacun, le temps partiel ou complet, la durée**, la rémunération avec un fixe et une part variable sur objectifs, et le soutien apporté au prestataire."
        },
        {
          "type": "paragraph",
          "text": "Nous vendons de l'externalisation, et nous le disons franchement : **ce n'est pas la bonne réponse pour tout le monde.** Une entreprise qui réalise déjà un chiffre solide sur une zone, avec une direction commerciale capable d'encadrer l'export, a souvent intérêt à recruter."
        },
        {
          "type": "heading",
          "text": "Le contrôle ne vient pas de la proximité"
        },
        {
          "type": "paragraph",
          "text": "C'est l'objection que nous entendons le plus souvent. Un commercial salarié, installé dans vos locaux, donne l'impression qu'on sait ce qu'il fait de ses journées. Un partenaire qui travaille depuis Casablanca, Tunis ou Abidjan paraît plus difficile à suivre."
        },
        {
          "type": "paragraph",
          "text": "**La proximité rassure. Elle ne renseigne pas.** Un commercial que vous croisez chaque matin vous paraît sous contrôle, parce que vous le voyez. Sa présence au bureau ne dit pourtant rien du nombre de distributeurs qu'il a relancés, ni des devis qui attendent une réponse. Bien des dirigeants l'ont appris à leurs dépens : un salarié installé dans le bureau voisin peut laisser filer des mois de prospection sans que personne s'en aperçoive, tant que personne ne regarde ses résultats."
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **une activité commerciale se suit dans ses traces écrites**, quelle que soit la distance."
        },
        {
          "type": "heading",
          "text": "Les 5 outils de contrôle à exiger, salarié ou partenaire"
        },
        {
          "type": "paragraph",
          "text": "Ces outils valent pour les 2 options, et c'est ce qui simplifie la décision. **Vous ne choisissez plus entre contrôler et déléguer. Vous choisissez qui exécute, sous le même contrôle.**"
        },
        {
          "type": "list",
          "items": [
            "**Un pipeline à jour.** Chaque opportunité y figure avec son interlocuteur, son étape, son montant estimé et sa prochaine action datée.",
            "**Des prévisions de ventes consolidées.** Ce qui peut raisonnablement tomber dans les 3 prochains mois, avec les écarts par rapport à la prévision précédente et leur explication.",
            "**Un compte rendu après chaque rendez-vous important.** Qui était présent, ce qui a été dit et promis de part et d'autre, et la suite prévue.",
            "**Une revue régulière des distributeurs.** Leur activité, leurs difficultés, leurs priorités et le plan d'action convenu avec chacun.",
            "**Un point de pilotage à date fixe.** Toujours au même moment, on regarde les chiffres ensemble et on décide de la suite."
          ]
        },
        {
          "type": "paragraph",
          "text": "Si votre commercial, interne ou externe, ne vous fournit pas ces éléments, **commencez par les lui demander.** La plupart des difficultés de suivi se règlent par la méthode, avant de remettre en cause le statut de la personne."
        },
        {
          "type": "heading",
          "text": "3 questions pour trancher"
        },
        {
          "type": "list",
          "items": [
            "**Le chiffre d'affaires de la zone paie-t-il déjà un poste à temps plein ?** Oui : le recrutement mérite d'être étudié. Non : externaliser, pas de structure à financer avant d'en avoir les revenus.",
            "**Avez-vous en interne quelqu'un qui sait piloter une activité export ?** Oui : cette personne encadrera le commercial et suivra son activité. Non : un commercial isolé, que personne ne relit, rend le recrutement plus risqué.",
            "**Le marché demande-t-il un réseau local que vous n'avez pas ?** Oui : un partenaire qui connaît déjà le terrain vous fait gagner du temps. Non : vos contacts existent déjà, un salarié peut les faire fructifier."
          ]
        },
        {
          "type": "heading",
          "text": "Ce que nous voyons sur le terrain"
        },
        {
          "type": "paragraph",
          "text": "Sur l'Afrique francophone, nous travaillons **marché par marché**. Notre base compte **plus de 7 000 décideurs qualifiés sur plus de 20 marchés** en Afrique et au Moyen-Orient. **Plus de 30 entreprises** européennes, américaines, africaines et chinoises nous ont déjà confié leur développement commercial."
        },
        {
          "type": "paragraph",
          "text": "Pour un acteur européen du B2B, nous avons démarré **un accompagnement prévu pour 6 mois**. Il est **renouvelé depuis plus d'un an** et a permis d'ouvrir plusieurs marchés en Afrique francophone : des marchés mieux compris, des partenaires identifiés, un pipeline structuré, et déjà **plus de 100 K€ de commandes confirmées**."
        },
        {
          "type": "paragraph",
          "text": "Parce qu'un commercial export n'est pas un simple poste à pourvoir.\nC'est un accès au marché."
        },
        {
          "type": "heading",
          "text": "Questions fréquentes"
        },
        {
          "type": "subheading",
          "text": "Combien de temps faut-il à un commercial export pour signer ses premières commandes ?"
        },
        {
          "type": "paragraph",
          "text": "Cela dépend surtout du réseau dont il dispose sur la zone. Un commercial qui découvre un marché doit d'abord identifier les décideurs, les distributeurs et les circuits d'achat avant de signer. En Afrique et au Moyen-Orient, ce réseau pèse lourd dans le délai : celui qui connaît déjà les bons interlocuteurs part de plus près que celui qui doit les trouver. C'est pourquoi une entreprise sans chiffre sur une zone commence souvent par un partenaire déjà implanté. Elle recrute ensuite, quand le marché a prouvé qu'il pouvait payer un poste à temps plein."
        },
        {
          "type": "subheading",
          "text": "Peut-on contrôler un commercial externalisé aussi bien qu'un salarié ?"
        },
        {
          "type": "paragraph",
          "text": "Oui, à condition d'exiger les mêmes outils que pour un salarié : un pipeline à jour, des prévisions de ventes consolidées, un compte rendu après chaque rendez-vous important, une revue régulière des distributeurs et un point de pilotage à date fixe. Le contrôle ne vient pas de la proximité physique mais des traces écrites de l'activité commerciale. Un salarié présent dans vos locaux qui n'en fournit aucun est moins suivi qu'un partenaire à l'étranger qui les tient à jour chaque semaine. La bonne question n'est donc pas de savoir où il travaille, mais ce qu'il vous montre."
        },
        {
          "type": "subheading",
          "text": "Qu'est-ce qu'un contrat d'externalisation commerciale export doit prévoir ?"
        },
        {
          "type": "paragraph",
          "text": "Team France Export, le dispositif public d'accompagnement à l'international, liste plusieurs points à fixer dans ce type de contrat. D'abord les rôles de chacun, le temps partiel ou complet consacré à votre activité et la durée de la prestation. Ensuite la rémunération, avec une part fixe et une part variable sur objectifs. Enfin le soutien apporté par l'entreprise à son prestataire. S'y ajoutent, en pratique, les outils de suivi attendus : pipeline, prévisions de ventes et comptes rendus. Les écrire dans le contrat dès le départ évite de les négocier plus tard, quand la relation est déjà engagée."
        },
        {
          "type": "subheading",
          "text": "Faut-il viser toute l'Afrique francophone ou un seul pays ?"
        },
        {
          "type": "paragraph",
          "text": "Il vaut mieux viser l'Afrique francophone, mais la travailler marché par marché. Un seul pays peut être trop étroit pour justifier un effort commercial durable. Et chaque marché a ses propres décideurs, ses distributeurs et ses circuits d'achat : la Tunisie, le Maroc, la Côte d'Ivoire ou le Sénégal ne s'abordent pas de la même façon. L'approche qui fonctionne consiste à prioriser quelques marchés selon votre offre et à y identifier les bons interlocuteurs. La démarche s'étend ensuite aux suivants, avec ce que les premiers vous ont appris."
        },
        {
          "type": "heading",
          "text": "Échangeons"
        },
        {
          "type": "paragraph",
          "text": "Vous hésitez entre recruter et externaliser sur une zone précise ? Décrivez-nous votre marché et votre situation. **Nous vous dirons franchement quelle option nous paraît la plus adaptée.**"
        },
        {
          "type": "paragraph",
          "text": "[Parlons de votre marché](/contact) · [Découvrir le pilotage commercial externalisé](/nos-solutions/pilotage-commercial-externalise)"
        }
      ]
    },
    "en": {
      "title": "In-house or outsourced export sales: how to decide",
      "preview": "Hiring an export sales rep or outsourcing the role: when each option works, and the control tools to require in both cases.",
      "content": [
        {
          "type": "highlight",
          "text": "**It is not a question of status. It is a question of market, revenue and control.**"
        },
        {
          "type": "paragraph",
          "text": "**Hiring an export sales rep** makes sense when the region's revenue already pays for a full-time role and someone in your company knows how to manage it. **Outsourcing** is the right choice when that revenue still has to be built, or when the market calls for a network you do not have yet. Either way, **the same level of control applies**."
        },
        {
          "type": "heading",
          "text": "In short"
        },
        {
          "type": "list",
          "items": [
            "**Hiring works** when the region pays for the role, an export manager oversees it and you can wait for the first results.",
            "**Outsourcing works** when you first need to find a market, decision-makers and distributors, before funding a structure.",
            "**Being close does not mean being in control.** A pipeline, forecasts and meeting reports do.",
            "**In French-speaking Africa**, each market is worked on its own: Tunisia, Morocco, Côte d'Ivoire and Senegal have different decision-makers and different buying channels."
          ]
        },
        {
          "type": "heading",
          "text": "Hiring: what you gain, and what you need to have already"
        },
        {
          "type": "paragraph",
          "text": "A salaried rep dedicated to one region **works entirely for you**. They know your products in depth, carry your culture to your distributors, and whatever they build stays in your company."
        },
        {
          "type": "paragraph",
          "text": "The role still has to be sustainable. An experienced export rep is **a significant investment**, travel included. They also need time to sign their first orders in a market they are discovering. In Africa and the Middle East, **the local network weighs heavily on that timeline**: someone who first has to find the right distributors starts further back than someone who already knows them."
        },
        {
          "type": "paragraph",
          "text": "In other words: **hiring is a good decision when 3 conditions are met.**"
        },
        {
          "type": "list",
          "items": [
            "**The region's revenue pays for the role.**",
            "**Someone in-house knows how to manage an export business.**",
            "**You can afford to wait for the first results.**"
          ]
        },
        {
          "type": "heading",
          "text": "Outsourcing: when you first need to find a market"
        },
        {
          "type": "paragraph",
          "text": "Our job is not to find subcontracting work. **It is to find a market**: the decision-makers, buyers and distributors who will purchase your products."
        },
        {
          "type": "paragraph",
          "text": "Team France Export, the French public body that supports companies abroad, describes the situations in which outsourcing export sales makes sense ([source, in French](https://www.teamfrance-export.fr/services/externalisation-de-la-prospection1?codeProgramme=PE002_PROGRAMME_REGION&region=entreprisespaysdelaloire&issmap=true)). Among them, companies that:"
        },
        {
          "type": "list",
          "items": [
            "**do not yet have the export revenue** to pay for a full-time export director;",
            "**want to dedicate a resource to a country or region** without the revenue there to pay for it yet;",
            "**want sales capacity up and running quickly**, without a long recruitment process;",
            "**prefer to focus on their production** and on the markets they already know."
          ]
        },
        {
          "type": "paragraph",
          "text": "The same page lists what an outsourcing contract should set out: **each party's role, part-time or full-time involvement, and duration**, a fee with a fixed part and a variable part tied to targets, and the support the company gives its provider."
        },
        {
          "type": "paragraph",
          "text": "We sell outsourcing, and we say it plainly: **it is not the right answer for everyone.** A company that already earns solid revenue in a region, with a sales management team able to oversee export, is often better off hiring."
        },
        {
          "type": "heading",
          "text": "Control does not come from proximity"
        },
        {
          "type": "paragraph",
          "text": "This is the objection we hear most often. A salaried rep working in your offices gives the impression that you know how they spend their days. A partner working from Casablanca, Tunis or Abidjan seems harder to follow."
        },
        {
          "type": "paragraph",
          "text": "**Proximity reassures. It does not inform.** A rep you see every morning feels under control, because you see them. Yet their presence in the office says nothing about how many distributors they followed up with, or which quotes are still waiting for an answer. Plenty of business owners have learned this the hard way: an employee in the next office can let months of prospecting slip by without anyone noticing, as long as nobody looks at the results."
        },
        {
          "type": "paragraph",
          "text": "In other words: **sales activity is tracked through its written record**, whatever the distance."
        },
        {
          "type": "heading",
          "text": "The 5 control tools to require, employee or partner"
        },
        {
          "type": "paragraph",
          "text": "These tools apply to both options, which is what makes the decision simpler. **You are no longer choosing between control and delegation. You are choosing who does the work, under the same control.**"
        },
        {
          "type": "list",
          "items": [
            "**An up-to-date pipeline.** Every opportunity is listed with its contact, its stage, its estimated value and its next dated action.",
            "**Consolidated sales forecasts.** What can reasonably close in the next 3 months, with the gaps against the previous forecast and why.",
            "**A report after every important meeting.** Who attended, what was said and promised on each side, and the agreed next step.",
            "**A regular distributor review.** Their activity, their difficulties, their priorities and the action plan agreed with each of them.",
            "**A management review on a fixed date.** Always at the same time, you look at the numbers together and decide what comes next."
          ]
        },
        {
          "type": "paragraph",
          "text": "If your rep, in-house or outsourced, does not give you these, **start by asking for them.** Most tracking problems are solved by method, before questioning the person's status."
        },
        {
          "type": "heading",
          "text": "3 questions to decide"
        },
        {
          "type": "list",
          "items": [
            "**Does the region's revenue already pay for a full-time role?** Yes: hiring is worth considering. No: outsource, with no structure to fund before the revenue is there.",
            "**Do you have someone in-house who knows how to manage an export business?** Yes: that person will oversee the rep and follow their activity. No: an isolated rep whose work nobody reviews makes hiring riskier.",
            "**Does the market call for a local network you do not have?** Yes: a partner who already knows the ground saves you time. No: your contacts already exist, and an employee can build on them."
          ]
        },
        {
          "type": "heading",
          "text": "What we see on the ground"
        },
        {
          "type": "paragraph",
          "text": "In French-speaking Africa, we work **market by market**. Our database holds **more than 7,000 qualified decision-makers across more than 20 markets** in Africa and the Middle East. **More than 30 companies** from Europe, the Americas, Africa and China have already trusted us with their business development."
        },
        {
          "type": "paragraph",
          "text": "For a European B2B company, we started **a mission planned for 6 months**. It has been **renewed for more than a year** and has opened several markets in French-speaking Africa: markets that are better understood, partners identified, a structured pipeline, and already **more than €100K in confirmed orders**."
        },
        {
          "type": "paragraph",
          "text": "Because an export sales rep is not just a position to fill.\nIt is access to a market."
        },
        {
          "type": "heading",
          "text": "Frequently asked questions"
        },
        {
          "type": "subheading",
          "text": "How long does it take an export sales rep to sign their first orders?"
        },
        {
          "type": "paragraph",
          "text": "It depends mostly on the network they have in the region. A rep who is new to a market first has to identify the decision-makers, the distributors and the buying channels before signing anything. In Africa and the Middle East, that network weighs heavily on the timeline: someone who already knows the right contacts starts much closer than someone who has to find them. That is why a company with no revenue in a region often starts with a partner already established there. It hires later, once the market has proven it can pay for a full-time role."
        },
        {
          "type": "subheading",
          "text": "Can you control an outsourced rep as well as an employee?"
        },
        {
          "type": "paragraph",
          "text": "Yes, provided you require the same tools as for an employee: an up-to-date pipeline, consolidated sales forecasts, a report after every important meeting, a regular distributor review and a management review on a fixed date. Control does not come from physical proximity but from the written record of sales activity. An employee in your offices who provides none of it is less closely followed than a partner abroad who updates it every week. So the right question is not where they work, but what they show you."
        },
        {
          "type": "subheading",
          "text": "What should an outsourced export sales contract include?"
        },
        {
          "type": "paragraph",
          "text": "Team France Export, the French public body that supports companies abroad, lists several points to settle in this kind of contract. First, each party's role, the part-time or full-time involvement in your business and the length of the engagement. Then the fee, with a fixed part and a variable part tied to targets. Finally, the support the company gives its provider. In practice, add the tracking tools you expect: pipeline, sales forecasts and meeting reports. Writing them into the contract from the start saves negotiating them later, once the relationship is already under way."
        },
        {
          "type": "subheading",
          "text": "Should you target all of French-speaking Africa or a single country?"
        },
        {
          "type": "paragraph",
          "text": "It is better to target French-speaking Africa, but to work it market by market. A single country can be too narrow to justify a lasting sales effort. And each market has its own decision-makers, distributors and buying channels: Tunisia, Morocco, Côte d'Ivoire and Senegal are not approached the same way. The approach that works is to prioritise a few markets based on your offer and identify the right contacts there. You then extend to the next ones, using what the first ones taught you."
        },
        {
          "type": "heading",
          "text": "Let's talk"
        },
        {
          "type": "paragraph",
          "text": "Not sure whether to hire or outsource for a specific region? Tell us about your market and your situation. **We will tell you plainly which option looks best suited to you.**"
        },
        {
          "type": "paragraph",
          "text": "[Talk to us about your market](/en/contact) · [Discover outsourced export sales management](/en/solutions/outsourced-export-sales-management)"
        }
      ]
    },
    "ar": {
      "title": "مندوب مبيعات للتصدير: توظيفه أم الاستعانة بجهة خارجية؟ كيف تحسمون القرار",
      "preview": "توظيف مندوب مبيعات للتصدير أو إسناد هذه المهمة إلى جهة خارجية: متى يصلح كل خيار، وما أدوات المتابعة التي يجب اشتراطها في الحالتين.",
      "content": [
        {
          "type": "highlight",
          "text": "**المسألة ليست مسألة صفة وظيفية، بل مسألة سوق ورقم أعمال ومتابعة.**"
        },
        {
          "type": "paragraph",
          "text": "**توظيف مندوب مبيعات للتصدير** يكون مبرراً عندما يغطي رقم أعمال المنطقة تكلفة وظيفة بدوام كامل، ويوجد في شركتكم من يعرف كيف يديرها. أما **الاستعانة بجهة خارجية** فتصبح الخيار الصحيح عندما لا يزال هذا الرقم في طور البناء، أو عندما يتطلب السوق شبكة علاقات لا تملكونها بعد. وفي الحالتين، **تبقى المتابعة نفسها ضرورية**."
        },
        {
          "type": "heading",
          "text": "باختصار"
        },
        {
          "type": "list",
          "items": [
            "**التوظيف ينجح** عندما تغطي المنطقة تكلفة الوظيفة، ويشرف عليها مدير تصدير، ويمكنكم انتظار النتائج الأولى.",
            "**الاستعانة بجهة خارجية تنجح** عندما يجب أولاً إيجاد السوق وصناع القرار والموزعين، قبل تمويل هيكل كامل.",
            "**القرب لا يضمن المتابعة.** أما خط الصفقات والتوقعات وتقارير الاجتماعات فتضمنها.",
            "**في أفريقيا الناطقة بالفرنسية** يُعامل كل سوق على حدة: تونس والمغرب وكوت ديفوار والسنغال لا تتشابه في صناع القرار ولا في قنوات الشراء."
          ]
        },
        {
          "type": "heading",
          "text": "التوظيف: ما تكسبونه، وما يجب أن يتوفر لديكم مسبقاً"
        },
        {
          "type": "paragraph",
          "text": "مندوب المبيعات الموظف والمخصص لمنطقة واحدة **يعمل لصالحكم بالكامل**. يعرف منتجاتكم معرفة عميقة، وينقل ثقافة شركتكم إلى الموزعين، وما يبنيه يبقى لديكم."
        },
        {
          "type": "paragraph",
          "text": "لكن يجب أن تكون الوظيفة قابلة للاستمرار. فمندوب التصدير المتمرس يمثل **استثماراً كبيراً**، بما في ذلك تكاليف السفر. ويحتاج أيضاً إلى وقت لتوقيع طلبياته الأولى في سوق يكتشفه للمرة الأولى. وفي أفريقيا والشرق الأوسط **تؤثر الشبكة المحلية كثيراً في هذه المدة**: فمن عليه أن يبحث أولاً عن الموزعين المناسبين ينطلق من نقطة أبعد ممن يعرفهم مسبقاً."
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **التوظيف قرار صائب عندما تجتمع 3 شروط.**"
        },
        {
          "type": "list",
          "items": [
            "**رقم أعمال المنطقة يغطي تكلفة الوظيفة.**",
            "**يوجد في الشركة من يعرف كيف يدير نشاط التصدير.**",
            "**لديكم الوقت لانتظار النتائج الأولى.**"
          ]
        },
        {
          "type": "heading",
          "text": "الاستعانة بجهة خارجية: عندما يجب أولاً إيجاد السوق"
        },
        {
          "type": "paragraph",
          "text": "مهمتنا ليست البحث عن عقود مناولة. **مهمتنا إيجاد السوق**: صناع القرار والمشترون والموزعون الذين سيشترون منتجاتكم."
        },
        {
          "type": "paragraph",
          "text": "تصف هيئة Team France Export، وهي الجهاز العام الفرنسي لمرافقة الشركات في الخارج، الحالات التي يكون فيها إسناد قوى البيع التصديرية إلى جهة خارجية منطقياً ([المصدر، بالفرنسية](https://www.teamfrance-export.fr/services/externalisation-de-la-prospection1?codeProgramme=PE002_PROGRAMME_REGION&region=entreprisespaysdelaloire&issmap=true)). ومن بينها الشركات التي:"
        },
        {
          "type": "list",
          "items": [
            "**لا تملك بعد رقم أعمال تصديري** يغطي تكلفة مدير تصدير بدوام كامل؛",
            "**تريد تخصيص مورد لبلد أو منطقة** دون أن يتوفر فيها بعد الرقم الذي يغطي تكلفته؛",
            "**تريد قوى بيع جاهزة للعمل بسرعة**، دون عملية توظيف طويلة؛",
            "**تفضل التركيز على إنتاجها** وعلى الأسواق التي تعرفها جيداً."
          ]
        },
        {
          "type": "paragraph",
          "text": "وتذكّر الصفحة نفسها بما يجب أن يحدده عقد الاستعانة بجهة خارجية: **دور كل طرف، والعمل بدوام جزئي أو كامل، والمدة**، والأجر بجزء ثابت وجزء متغير مرتبط بالأهداف، والدعم الذي تقدمه الشركة لمقدم الخدمة."
        },
        {
          "type": "paragraph",
          "text": "نحن نبيع خدمة الاستعانة بجهة خارجية، ونقولها بصراحة: **إنها ليست الحل المناسب للجميع.** فالشركة التي تحقق رقم أعمال متيناً في منطقة ما، ولديها إدارة تجارية قادرة على الإشراف على التصدير، غالباً ما يكون من مصلحتها أن توظف."
        },
        {
          "type": "heading",
          "text": "المتابعة لا تأتي من القرب"
        },
        {
          "type": "paragraph",
          "text": "هذا هو الاعتراض الذي نسمعه أكثر من غيره. فالمندوب الموظف الذي يعمل في مكاتبكم يعطي انطباعاً بأنكم تعرفون كيف يقضي يومه. أما الشريك الذي يعمل من الدار البيضاء أو تونس أو أبيدجان فيبدو أصعب في المتابعة."
        },
        {
          "type": "paragraph",
          "text": "**القرب يطمئن، لكنه لا يُعلِم.** المندوب الذي تلتقونه كل صباح يبدو تحت السيطرة لأنكم ترونه. غير أن حضوره في المكتب لا يقول شيئاً عن عدد الموزعين الذين تابعهم، ولا عن عروض الأسعار التي تنتظر رداً. وقد تعلّم كثير من المسيّرين ذلك على حسابهم: فالموظف الجالس في المكتب المجاور قد يضيّع أشهراً من التنقيب التجاري دون أن ينتبه أحد، ما دام لا أحد ينظر إلى نتائجه."
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **يُتابَع النشاط التجاري من خلال آثاره المكتوبة**، مهما كانت المسافة."
        },
        {
          "type": "heading",
          "text": "أدوات المتابعة الخمس التي يجب اشتراطها، موظفاً كان أم شريكاً"
        },
        {
          "type": "paragraph",
          "text": "تصلح هذه الأدوات للخيارين، وهذا ما يبسّط القرار. **لم تعودوا تختارون بين المتابعة والتفويض، بل تختارون من ينفّذ، تحت المتابعة نفسها.**"
        },
        {
          "type": "list",
          "items": [
            "**خط صفقات محدّث.** تظهر فيه كل فرصة مع جهة الاتصال ومرحلتها وقيمتها التقديرية والإجراء التالي بتاريخه.",
            "**توقعات مبيعات موحّدة.** ما يمكن أن يتحقق بشكل معقول خلال الأشهر الـ3 المقبلة، مع الفروق عن التوقع السابق وتفسيرها.",
            "**تقرير بعد كل اجتماع مهم.** من حضر، وما قيل ووُعد به من الطرفين، والخطوة التالية المتفق عليها.",
            "**مراجعة منتظمة للموزعين.** نشاطهم وصعوباتهم وأولوياتهم وخطة العمل المتفق عليها مع كل منهم.",
            "**اجتماع متابعة في موعد ثابت.** في الموعد نفسه دائماً، تُراجَع الأرقام معاً ويُتخذ القرار بشأن الخطوة التالية."
          ]
        },
        {
          "type": "paragraph",
          "text": "إذا لم يقدّم لكم مندوبكم، داخلياً كان أم خارجياً، هذه العناصر، **فابدؤوا بطلبها منه.** فمعظم صعوبات المتابعة تُحل بالمنهجية، قبل إعادة النظر في صفة الشخص."
        },
        {
          "type": "heading",
          "text": "3 أسئلة لحسم القرار"
        },
        {
          "type": "list",
          "items": [
            "**هل يغطي رقم أعمال المنطقة تكلفة وظيفة بدوام كامل؟** نعم: التوظيف يستحق الدراسة. لا: استعينوا بجهة خارجية، فلا هيكل تموّلونه قبل أن تتوفر الإيرادات.",
            "**هل يوجد في شركتكم من يعرف كيف يدير نشاط التصدير؟** نعم: هذا الشخص سيشرف على المندوب ويتابع نشاطه. لا: المندوب المعزول الذي لا يراجع أحد عمله يجعل التوظيف أكثر خطورة.",
            "**هل يتطلب السوق شبكة محلية لا تملكونها؟** نعم: الشريك الذي يعرف الميدان يوفّر عليكم الوقت. لا: علاقاتكم موجودة أصلاً، ويمكن لموظف أن يستثمرها."
          ]
        },
        {
          "type": "heading",
          "text": "ما نراه في الميدان"
        },
        {
          "type": "paragraph",
          "text": "في أفريقيا الناطقة بالفرنسية نعمل **سوقاً بسوق**. تضم قاعدة بياناتنا **أكثر من 7000 صانع قرار مؤهل في أكثر من 20 سوقاً** في أفريقيا والشرق الأوسط. وقد أوكلت إلينا **أكثر من 30 شركة** أوروبية وأمريكية وأفريقية وصينية تطويرها التجاري."
        },
        {
          "type": "paragraph",
          "text": "لصالح شركة أوروبية تعمل في مجال التعامل بين الشركات، بدأنا **مهمة مرافقة مقررة لمدة 6 أشهر**. وقد **جُدّدت منذ أكثر من عام**، وأتاحت فتح عدة أسواق في أفريقيا الناطقة بالفرنسية: أسواق أصبحت مفهومة بشكل أفضل، وشركاء تم تحديدهم، وخط صفقات منظم، و**أكثر من 100 ألف يورو من الطلبيات المؤكدة** حتى الآن."
        },
        {
          "type": "paragraph",
          "text": "لأن مندوب التصدير ليس مجرد وظيفة يجب شغلها.\nإنه بوابة إلى السوق."
        },
        {
          "type": "heading",
          "text": "أسئلة شائعة"
        },
        {
          "type": "subheading",
          "text": "كم يحتاج مندوب التصدير من الوقت لتوقيع طلبياته الأولى؟"
        },
        {
          "type": "paragraph",
          "text": "يتوقف ذلك أساساً على شبكة العلاقات التي يملكها في المنطقة. فالمندوب الذي يكتشف سوقاً جديدة عليه أولاً أن يحدد صناع القرار والموزعين وقنوات الشراء قبل أن يوقّع أي طلبية. وفي أفريقيا والشرق الأوسط تؤثر هذه الشبكة كثيراً في المدة: فمن يعرف المحاورين المناسبين ينطلق من نقطة أقرب بكثير ممن عليه أن يجدهم. ولهذا تبدأ الشركة التي لا تحقق رقم أعمال في منطقة ما غالباً بشريك موجود فيها، ثم توظف لاحقاً عندما يثبت السوق قدرته على تغطية وظيفة بدوام كامل."
        },
        {
          "type": "subheading",
          "text": "هل يمكن متابعة مندوب خارجي بالقدر نفسه الذي يُتابَع به الموظف؟"
        },
        {
          "type": "paragraph",
          "text": "نعم، بشرط اشتراط الأدوات نفسها التي تُطلب من الموظف: خط صفقات محدّث، وتوقعات مبيعات موحّدة، وتقرير بعد كل اجتماع مهم، ومراجعة منتظمة للموزعين، واجتماع متابعة في موعد ثابت. فالمتابعة لا تأتي من القرب الجسدي، بل من الآثار المكتوبة للنشاط التجاري. والموظف الحاضر في مكاتبكم الذي لا يقدّم أياً منها أقل خضوعاً للمتابعة من شريك في الخارج يحدّثها كل أسبوع. فالسؤال الصحيح إذن ليس أين يعمل، بل ماذا يُريكم."
        },
        {
          "type": "subheading",
          "text": "ماذا يجب أن يتضمن عقد الاستعانة بجهة خارجية للمبيعات التصديرية؟"
        },
        {
          "type": "paragraph",
          "text": "تسرد هيئة Team France Export، وهي الجهاز العام الفرنسي لمرافقة الشركات في الخارج، عدة نقاط يجب تحديدها في هذا النوع من العقود. أولاً دور كل طرف، والعمل بدوام جزئي أو كامل في نشاطكم، ومدة الخدمة. ثم الأجر، بجزء ثابت وجزء متغير مرتبط بالأهداف. وأخيراً الدعم الذي تقدمه الشركة لمقدم الخدمة. وتضاف إليها عملياً أدوات المتابعة المنتظرة: خط الصفقات وتوقعات المبيعات والتقارير. وكتابتها في العقد منذ البداية يغني عن التفاوض بشأنها لاحقاً، عندما تكون العلاقة قد بدأت."
        },
        {
          "type": "subheading",
          "text": "هل يجب استهداف أفريقيا الناطقة بالفرنسية بأكملها أم بلد واحد؟"
        },
        {
          "type": "paragraph",
          "text": "من الأفضل استهداف أفريقيا الناطقة بالفرنسية، مع العمل عليها سوقاً بسوق. فبلد واحد قد يكون ضيقاً جداً لتبرير جهد تجاري مستدام. ولكل سوق صناع قراره وموزعوه وقنوات شرائه: فتونس والمغرب وكوت ديفوار والسنغال لا تُقارَب بالطريقة نفسها. والنهج الناجح هو ترتيب أولويات بضعة أسواق وفق عرضكم، وتحديد المحاورين المناسبين فيها، ثم التوسع إلى الأسواق التالية مستفيدين مما تعلمتموه من الأولى."
        },
        {
          "type": "heading",
          "text": "لنتحدث"
        },
        {
          "type": "paragraph",
          "text": "هل تترددون بين التوظيف والاستعانة بجهة خارجية في منطقة محددة؟ صفوا لنا سوقكم ووضعكم. **سنقول لكم بصراحة أي خيار نراه الأنسب لكم.**"
        },
        {
          "type": "paragraph",
          "text": "[لنتحدث عن سوقكم](/ar/contact) · [اكتشفوا الإدارة التجارية الخارجية](/ar/solutions/pilotage-commercial-externalise)"
        }
      ]
    }
  },
  {
    "key": "trouver-partenaire-commercial-afrique-du-nord",
    "slug": {
      "fr": "trouver-partenaire-commercial-afrique-du-nord",
      "en": "finding-commercial-partners-north-africa",
      "ar": "trouver-partenaire-commercial-afrique-du-nord"
    },
    "status": "published",
    "publishedAt": "2026-12-22",
    "author": "Stéphane Allain",
    "image": null,
    "source": {
      "type": "manual",
      "url": null
    },
    "themes": [
      "export"
    ],
    "zones": [
      "africa"
    ],
    "countries": [],
    "fr": {
      "title": "Trouver un partenaire commercial en Afrique du Nord : par où commencer ?",
      "metaTitle": "Trouver un partenaire commercial en Afrique du Nord",
      "preview": "Agent, distributeur, importateur : avant de prospecter au Maroc, en Tunisie ou en Algérie, définissez le partenaire dont vous avez réellement besoin.",
      "content": [
        {
          "type": "highlight",
          "text": "**Le bon partenaire n'est pas celui qu'on cherche. C'est celui dont on a besoin.**"
        },
        {
          "type": "paragraph",
          "text": "**Par où commencer pour trouver un partenaire commercial en Afrique du Nord ?** Par une définition. Avant d'appeler le premier distributeur, écrivez ce que vous attendez de lui : qui achète la marchandise, qui la stocke, qui facture, qui suit le client. **Sans cette définition, vous risquez de qualifier des contacts qui ne répondront pas à votre besoin.**"
        },
        {
          "type": "heading",
          "text": "En bref"
        },
        {
          "type": "list",
          "items": [
            "**« Partenaire » recouvre des métiers différents.** Un agent négocie pour vous, un distributeur achète et revend sous son propre nom.",
            "**Un distributeur ne fait pas forcément du stockage.** Si vous avez besoin de stock sur place, dites-le dès le départ.",
            "**Le Maghreb ne se prospecte pas d'un bloc.** Maroc, Tunisie et Algérie ont chacun leurs décideurs et leurs circuits."
          ]
        },
        {
          "type": "heading",
          "text": "Définissez d'abord ce qu'est un partenaire pour vous"
        },
        {
          "type": "paragraph",
          "text": "Par expérience, beaucoup d'entreprises ne savent pas vraiment, au départ, ce qu'elles attendent. Elles disent chercher un distributeur. Au final, elles cherchent quelqu'un qui stocke leurs produits sur place. **Ce n'est pas la même chose** : un distributeur ne fait pas forcément du stockage."
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **le mot « partenaire » ne suffit pas à prospecter.** Il faut savoir quelle fonction vous voulez confier, et laquelle vous gardez."
        },
        {
          "type": "heading",
          "text": "Agent ou distributeur : la vraie différence"
        },
        {
          "type": "paragraph",
          "text": "Les deux peuvent porter vos produits sur un marché. Ils ne travaillent pas du tout de la même façon."
        },
        {
          "type": "list",
          "items": [
            "**L'agent commercial négocie pour vous.** Le droit européen le définit comme un intermédiaire indépendant, chargé de façon permanente de négocier des ventes pour une autre personne, ou de les négocier et de les conclure en son nom et pour son compte ([directive 86/653/CEE, article 1er](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:31986L0653)). Il ne facture pas vos clients : c'est vous qui gérez les échanges administratifs, donc les risques, et il est rémunéré à la commission ([Le Moci](https://www.lemoci.com/3-choisir-son-mode-dimplantation/)).",
            "**Le distributeur achète et revend.** C'est un commerçant qui achète et vend sous son propre nom les marchandises de l'exportateur, rémunéré par une marge. Il facture ses clients, gère ses risques, et n'est pas tenu de vous informer sur sa clientèle ([Le Moci](https://www.lemoci.com/3-choisir-son-mode-dimplantation/))."
          ]
        },
        {
          "type": "heading",
          "text": "5 questions à trancher avant de prospecter"
        },
        {
          "type": "paragraph",
          "text": "Ces questions décident du type de partenaire à chercher. **Répondez-y par écrit avant le premier rendez-vous.**"
        },
        {
          "type": "list",
          "items": [
            "**Qui achète la marchandise ?** Vous vendez au partenaire, ou il vend pour vous à vos clients.",
            "**Qui la stocke ?** Sur place, chez vous, ou chez un tiers.",
            "**Qui facture et qui porte le risque client ?** C'est la frontière entre l'agent et le distributeur.",
            "**Que voulez-vous savoir de vos clients finaux ?** Un distributeur n'est pas tenu de vous le dire. Si cette information compte pour vous, elle doit être prévue.",
            "**Quel territoire, et en exclusivité ou non ?** Un pays, une région, un secteur. Chaque choix change le profil à chercher."
          ]
        },
        {
          "type": "paragraph",
          "text": "Ces réponses donnent votre **fiche de partenaire idéal**. C'est elle qui sert ensuite à qualifier les contacts, pas l'inverse."
        },
        {
          "type": "heading",
          "text": "Le Maghreb, marché par marché"
        },
        {
          "type": "paragraph",
          "text": "Nous travaillons l'Afrique du Nord comme le reste de l'Afrique francophone : **marché par marché.** Le Maroc, la Tunisie et l'Algérie ne s'abordent pas de la même façon. Les décideurs ne sont pas les mêmes, les circuits d'achat non plus, et un partenaire solide dans un pays n'ouvre pas forcément le voisin."
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **une liste de distributeurs « Maghreb » n'est pas une stratégie.** Une liste de partenaires qualifiés, pays par pays, en est le début."
        },
        {
          "type": "heading",
          "text": "Les bonnes surprises"
        },
        {
          "type": "paragraph",
          "text": "Définir son partenaire, c'est aussi s'ouvrir à ce qu'on n'avait pas prévu. **C'est rare, mais nous l'avons vécu** : en cherchant un partenaire, un client découvre sur le marché un potentiel qu'il n'avait pas imaginé. Son approche change alors presque du tout au tout."
        },
        {
          "type": "paragraph",
          "text": "C'est une autre raison de partir d'une définition écrite. **Elle se révise quand le terrain apporte mieux.**"
        },
        {
          "type": "heading",
          "text": "Ce que nous voyons sur le terrain"
        },
        {
          "type": "paragraph",
          "text": "Notre base compte **plus de 7 000 décideurs qualifiés sur plus de 20 marchés** en Afrique et au Moyen-Orient. **Plus de 30 entreprises** nous ont déjà confié leur développement commercial."
        },
        {
          "type": "paragraph",
          "text": "Pour un acteur européen du B2B, nous avons démarré **un accompagnement prévu pour 6 mois**. Il est **renouvelé depuis plus d'un an** : des marchés mieux compris, des partenaires identifiés, un pipeline structuré, et déjà **plus de 100 K€ de commandes confirmées**."
        },
        {
          "type": "paragraph",
          "text": "Parce qu'un partenaire n'est pas un simple contact.\nC'est un accès au marché."
        },
        {
          "type": "heading",
          "text": "Questions fréquentes"
        },
        {
          "type": "subheading",
          "text": "Quelle est la différence entre un agent commercial et un distributeur ?"
        },
        {
          "type": "paragraph",
          "text": "L'agent commercial négocie des ventes pour votre compte, sans acheter la marchandise. Il ne facture pas vos clients : vous gardez les échanges administratifs et le risque, et il est rémunéré à la commission. Le distributeur, lui, achète vos produits et les revend sous son propre nom. Il facture ses clients, porte le risque et se rémunère sur sa marge."
        },
        {
          "type": "subheading",
          "text": "Un distributeur stocke-t-il forcément mes produits ?"
        },
        {
          "type": "paragraph",
          "text": "Non. Un distributeur achète et revend, mais il ne fait pas forcément du stockage sur place. Si vous avez besoin de stock dans le pays, c'est une exigence à poser dès la recherche, et à écrire dans le contrat. Beaucoup d'entreprises qui cherchent « un distributeur » cherchent en réalité quelqu'un qui stocke. Le dire tôt évite de qualifier des partenaires qui ne répondront pas à ce besoin."
        },
        {
          "type": "subheading",
          "text": "Comment trouver un partenaire commercial fiable au Maghreb ?"
        },
        {
          "type": "paragraph",
          "text": "Commencez par écrire le profil du partenaire dont vous avez besoin : achat ou commission, stockage, facturation, information sur les clients finaux, territoire. Travaillez ensuite chaque pays séparément, Maroc, Tunisie ou Algérie, avec ses propres décideurs et ses circuits. Qualifiez chaque contact contre votre profil écrit, avant de parler de prix. Et suivez la relation dans la durée, avec un pipeline et des comptes rendus, comme pour un commercial salarié."
        },
        {
          "type": "subheading",
          "text": "Faut-il viser tout le Maghreb ou un seul pays ?"
        },
        {
          "type": "paragraph",
          "text": "Mieux vaut prioriser quelques marchés selon votre offre, puis étendre. Chaque pays demande son propre travail de prospection, et un partenaire installé dans l'un n'ouvre pas forcément les autres. Ce que le premier marché vous apprend sert ensuite au suivant."
        },
        {
          "type": "heading",
          "text": "Échangeons"
        },
        {
          "type": "paragraph",
          "text": "Vous cherchez un partenaire au Maroc, en Tunisie ou en Algérie ? Décrivez-nous votre produit et ce que vous attendez de ce partenaire. **Nous vous aiderons d'abord à le définir, puis à le trouver.**"
        },
        {
          "type": "paragraph",
          "text": "[Parlons de votre marché](/contact) · [Commercial export : recruter ou externaliser ?](/news/commercial-export-recruter-ou-externaliser)"
        }
      ]
    },
    "en": {
      "title": "Finding commercial partners in North Africa: where to start",
      "metaTitle": "Finding commercial partners in North Africa",
      "preview": "Agent, distributor or importer: before you prospect in Morocco, Tunisia or Algeria, define the partner you actually need.",
      "content": [
        {
          "type": "highlight",
          "text": "**The right partner is not the one you are looking for. It is the one you need.**"
        },
        {
          "type": "paragraph",
          "text": "**Where do you start when looking for a commercial partner in North Africa?** With a definition. Before you call the first distributor, write down what you expect from them: who buys the goods, who stores them, who invoices, who looks after the customer. **Without that definition, you may end up qualifying contacts who will never meet your need.**"
        },
        {
          "type": "heading",
          "text": "In short"
        },
        {
          "type": "list",
          "items": [
            "**\"Partner\" covers different jobs.** An agent negotiates for you, a distributor buys and resells in its own name.",
            "**A distributor does not necessarily hold stock.** If you need stock in the country, say so from the start.",
            "**The Maghreb is not one single market.** Morocco, Tunisia and Algeria each have their own decision-makers and buying channels."
          ]
        },
        {
          "type": "heading",
          "text": "First, define what a partner means to you"
        },
        {
          "type": "paragraph",
          "text": "In our experience, many companies do not really know at the outset what they expect. They say they are looking for a distributor. In the end, what they want is someone who will store their products locally. **These are two different things**: a distributor does not necessarily hold stock."
        },
        {
          "type": "paragraph",
          "text": "In other words: **the word \"partner\" is not enough to start prospecting.** You need to know which job you want to hand over, and which one you are keeping."
        },
        {
          "type": "heading",
          "text": "Agent or distributor: the real difference"
        },
        {
          "type": "paragraph",
          "text": "Both can carry your products into a market. They do not work in the same way at all."
        },
        {
          "type": "list",
          "items": [
            "**A commercial agent negotiates for you.** European law defines the agent as a self-employed intermediary with continuing authority to negotiate sales on behalf of another person, or to negotiate and conclude them on behalf of and in the name of that person ([Directive 86/653/EEC, Article 1](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:31986L0653)). The agent does not invoice your customers: you handle the paperwork, and therefore the risk, and the agent is paid on commission ([Le Moci, in French](https://www.lemoci.com/3-choisir-son-mode-dimplantation/)).",
            "**A distributor buys and resells.** This is a trader who buys the exporter's goods and sells them in its own name, earning a margin. It invoices its customers, manages its own risk, and has no obligation to tell you who those customers are ([Le Moci, in French](https://www.lemoci.com/3-choisir-son-mode-dimplantation/))."
          ]
        },
        {
          "type": "heading",
          "text": "5 questions to settle before you prospect"
        },
        {
          "type": "paragraph",
          "text": "These questions decide which type of partner to look for. **Answer them in writing before the first meeting.**"
        },
        {
          "type": "list",
          "items": [
            "**Who buys the goods?** You sell to the partner, or the partner sells to your customers for you.",
            "**Who stores them?** In the country, at your own site, or with a third party.",
            "**Who invoices, and who carries the customer risk?** This is the line between an agent and a distributor.",
            "**What do you want to know about your end customers?** A distributor has no obligation to tell you. If that information matters to you, it has to be agreed in advance.",
            "**Which territory, and is it exclusive?** A country, a region, a sector. Each choice changes the profile to look for."
          ]
        },
        {
          "type": "paragraph",
          "text": "Your answers give you an **ideal partner profile**. You then use it to qualify contacts, not the other way round."
        },
        {
          "type": "heading",
          "text": "The Maghreb, market by market"
        },
        {
          "type": "paragraph",
          "text": "We work North Africa the way we work the rest of French-speaking Africa: **market by market.** Morocco, Tunisia and Algeria are not approached in the same way. The decision-makers are different, so are the buying channels, and a strong partner in one country does not necessarily open the door to its neighbour."
        },
        {
          "type": "paragraph",
          "text": "In other words: **a list of \"Maghreb\" distributors is not a strategy.** A list of qualified partners, country by country, is where one begins."
        },
        {
          "type": "heading",
          "text": "The good surprises"
        },
        {
          "type": "paragraph",
          "text": "Defining your partner also means staying open to what you had not planned. **It is rare, but we have seen it happen**: while looking for a partner, a client discovers potential in the market they had never imagined. Their approach then changes almost entirely."
        },
        {
          "type": "paragraph",
          "text": "That is another reason to start from a written definition. **You can revise it when the field offers something better.**"
        },
        {
          "type": "heading",
          "text": "What we see on the ground"
        },
        {
          "type": "paragraph",
          "text": "Our database holds **more than 7,000 qualified decision-makers across more than 20 markets** in Africa and the Middle East. **More than 30 companies** have already trusted us with their business development."
        },
        {
          "type": "paragraph",
          "text": "For a European B2B company, we started **a mission planned for 6 months**. It has been **renewed for more than a year**: markets that are better understood, partners identified, a structured pipeline, and already **more than €100K in confirmed orders**."
        },
        {
          "type": "paragraph",
          "text": "Because a partner is more than a contact.\nIt is access to a market."
        },
        {
          "type": "heading",
          "text": "Frequently asked questions"
        },
        {
          "type": "subheading",
          "text": "What is the difference between a commercial agent and a distributor?"
        },
        {
          "type": "paragraph",
          "text": "A commercial agent negotiates sales on your behalf without buying the goods. The agent does not invoice your customers: you keep the paperwork and the risk, and the agent is paid on commission. A distributor buys your products and resells them in its own name. It invoices its customers, carries the risk and earns its margin."
        },
        {
          "type": "subheading",
          "text": "Will a distributor always hold stock of my products?"
        },
        {
          "type": "paragraph",
          "text": "No. A distributor buys and resells, but does not necessarily store goods locally. If you need stock in the country, make it a requirement from the start of your search and write it into the contract. Many companies looking for \"a distributor\" are really looking for someone who will hold stock. Saying so early saves you from qualifying partners who cannot meet that need."
        },
        {
          "type": "subheading",
          "text": "How do you find a reliable commercial partner in the Maghreb?"
        },
        {
          "type": "paragraph",
          "text": "Start by writing the profile of the partner you need: purchase or commission, storage, invoicing, information on end customers, territory. Then work each country separately, whether Morocco, Tunisia or Algeria, with its own decision-makers and channels. Check every contact against your written profile before you talk about price. After that, follow the relationship over time with a pipeline and meeting reports, as you would with a salaried rep."
        },
        {
          "type": "subheading",
          "text": "Should you target the whole Maghreb or a single country?"
        },
        {
          "type": "paragraph",
          "text": "It is better to prioritise a few markets based on your offer, then extend. Each country needs its own prospecting work, and a partner established in one does not necessarily open the others. What the first market teaches you then helps with the next."
        },
        {
          "type": "heading",
          "text": "Let's talk"
        },
        {
          "type": "paragraph",
          "text": "Looking for a partner in Morocco, Tunisia or Algeria? Tell us about your product and what you expect from that partner. **We will help you define them first, then find them.**"
        },
        {
          "type": "paragraph",
          "text": "[Talk to us about your market](/en/contact) · [In-house or outsourced export sales?](/en/news/in-house-or-outsourced-export-sales)"
        }
      ]
    },
    "ar": {
      "title": "إيجاد شريك تجاري في شمال أفريقيا: من أين تبدؤون؟",
      "preview": "وكيل أم موزّع أم مستورد: قبل التنقيب التجاري في المغرب أو تونس أو الجزائر، حددوا الشريك الذي تحتاجون إليه فعلاً. المنهجية والأسئلة التي يجب طرحها.",
      "content": [
        {
          "type": "highlight",
          "text": "**الشريك المناسب ليس من تبحثون عنه، بل من تحتاجون إليه.**"
        },
        {
          "type": "paragraph",
          "text": "**من أين تبدؤون لإيجاد شريك تجاري في شمال أفريقيا؟** من التعريف. قبل الاتصال بأول موزّع، اكتبوا ما تنتظرونه منه: من يشتري البضاعة، ومن يخزّنها، ومن يصدر الفواتير، ومن يتابع الزبون. **من دون هذا التعريف، قد تؤهّلون جهات اتصال لا تلبي حاجتكم.**"
        },
        {
          "type": "heading",
          "text": "باختصار"
        },
        {
          "type": "list",
          "items": [
            "**كلمة «شريك» تشمل مهناً مختلفة.** الوكيل يتفاوض لصالحكم، والموزّع يشتري ويعيد البيع باسمه الخاص.",
            "**الموزّع لا يتولى التخزين بالضرورة.** إذا كنتم بحاجة إلى مخزون في البلد، فقولوا ذلك منذ البداية.",
            "**المغرب العربي ليس سوقاً واحدة.** لكل من المغرب وتونس والجزائر صناع قراره وقنواته."
          ]
        },
        {
          "type": "heading",
          "text": "حددوا أولاً ما يعنيه الشريك بالنسبة إليكم"
        },
        {
          "type": "paragraph",
          "text": "من واقع خبرتنا، لا تعرف شركات كثيرة في البداية ما الذي تنتظره فعلاً. تقول إنها تبحث عن موزّع، ثم يتبين أنها تبحث عمن يخزّن منتجاتها في البلد. **وهذان أمران مختلفان**: فالموزّع لا يتولى التخزين بالضرورة."
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **كلمة «شريك» لا تكفي لبدء التنقيب التجاري.** يجب أن تعرفوا أي مهمة تريدون إسنادها، وأي مهمة تحتفظون بها."
        },
        {
          "type": "heading",
          "text": "وكيل أم موزّع: الفرق الحقيقي"
        },
        {
          "type": "paragraph",
          "text": "يمكن لكليهما أن يحمل منتجاتكم إلى السوق، لكنهما لا يعملان بالطريقة نفسها إطلاقاً."
        },
        {
          "type": "list",
          "items": [
            "**الوكيل التجاري يتفاوض لصالحكم.** يعرّفه القانون الأوروبي بأنه وسيط مستقل مكلّف بصفة دائمة بالتفاوض على المبيعات لصالح شخص آخر، أو بالتفاوض عليها وإبرامها باسم هذا الشخص ولحسابه ([التوجيه 86/653، المادة 1، بالإنجليزية](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:31986L0653)). وهو لا يصدر الفواتير لزبائنكم: أنتم من يدير المعاملات الإدارية، وبالتالي المخاطر، ويتقاضى هو عمولة ([Le Moci، بالفرنسية](https://www.lemoci.com/3-choisir-son-mode-dimplantation/)).",
            "**الموزّع يشتري ويعيد البيع.** هو تاجر يشتري بضائع المصدّر ويبيعها باسمه الخاص، ويربح من هامشه. يصدر الفواتير لزبائنه، ويدير مخاطره، وليس ملزماً بإطلاعكم على زبائنه ([Le Moci، بالفرنسية](https://www.lemoci.com/3-choisir-son-mode-dimplantation/))."
          ]
        },
        {
          "type": "heading",
          "text": "5 أسئلة يجب حسمها قبل التنقيب التجاري"
        },
        {
          "type": "paragraph",
          "text": "هذه الأسئلة تحدد نوع الشريك الذي يجب البحث عنه. **أجيبوا عنها كتابةً قبل الاجتماع الأول.**"
        },
        {
          "type": "list",
          "items": [
            "**من يشتري البضاعة؟** تبيعون للشريك، أو يبيع هو لزبائنكم لصالحكم.",
            "**من يخزّنها؟** في البلد، أو لديكم، أو لدى طرف ثالث.",
            "**من يصدر الفواتير ومن يتحمل مخاطر الزبون؟** هذا هو الحد الفاصل بين الوكيل والموزّع.",
            "**ماذا تريدون أن تعرفوا عن زبائنكم النهائيين؟** الموزّع ليس ملزماً بإخباركم. إذا كانت هذه المعلومة مهمة لكم، فيجب الاتفاق عليها مسبقاً.",
            "**أي منطقة، وبحصرية أم من دونها؟** بلد أو جهة أو قطاع. كل خيار يغيّر مواصفات الشريك المطلوب."
          ]
        },
        {
          "type": "paragraph",
          "text": "تمنحكم هذه الإجابات **بطاقة الشريك المثالي**. وهي التي تُستخدم بعد ذلك لتأهيل جهات الاتصال، وليس العكس."
        },
        {
          "type": "heading",
          "text": "المغرب العربي، سوقاً بسوق"
        },
        {
          "type": "paragraph",
          "text": "نعمل في شمال أفريقيا كما نعمل في بقية أفريقيا الناطقة بالفرنسية: **سوقاً بسوق.** فالمغرب وتونس والجزائر لا تُقارَب بالطريقة نفسها. صناع القرار مختلفون، وقنوات الشراء كذلك، والشريك القوي في بلد لا يفتح بالضرورة سوق البلد المجاور."
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **قائمة موزّعين «للمغرب العربي» ليست استراتيجية.** أما قائمة شركاء مؤهلين، بلداً ببلد، فهي بدايتها."
        },
        {
          "type": "heading",
          "text": "المفاجآت السارة"
        },
        {
          "type": "paragraph",
          "text": "تحديد الشريك يعني أيضاً الانفتاح على ما لم يكن متوقعاً. **هذا نادر، لكننا عشناه**: أثناء البحث عن شريك، يكتشف أحد العملاء في السوق إمكانات لم يكن يتخيلها، فتتغير مقاربته بالكامل تقريباً."
        },
        {
          "type": "paragraph",
          "text": "وهذا سبب آخر للانطلاق من تعريف مكتوب. **فهو يُراجَع عندما يقدّم الميدان ما هو أفضل.**"
        },
        {
          "type": "heading",
          "text": "ما نراه في الميدان"
        },
        {
          "type": "paragraph",
          "text": "تضم قاعدة بياناتنا **أكثر من 7000 صانع قرار مؤهل في أكثر من 20 سوقاً** في أفريقيا والشرق الأوسط. وقد أوكلت إلينا **أكثر من 30 شركة** تطويرها التجاري."
        },
        {
          "type": "paragraph",
          "text": "لصالح شركة أوروبية تعمل في مجال التعامل بين الشركات، بدأنا **مهمة مرافقة مقررة لمدة 6 أشهر**. وهي **تُجدَّد منذ أكثر من عام**: أسواق أصبحت مفهومة بشكل أفضل، وشركاء تم تحديدهم، وخط صفقات منظم، و**أكثر من 100 ألف يورو من الطلبيات المؤكدة** حتى الآن."
        },
        {
          "type": "paragraph",
          "text": "لأن الشريك ليس مجرد جهة اتصال.\nإنه بوابة إلى السوق."
        },
        {
          "type": "heading",
          "text": "أسئلة شائعة"
        },
        {
          "type": "subheading",
          "text": "ما الفرق بين الوكيل التجاري والموزّع؟"
        },
        {
          "type": "paragraph",
          "text": "الوكيل التجاري يتفاوض على المبيعات لحسابكم من دون أن يشتري البضاعة. وهو لا يصدر الفواتير لزبائنكم: تحتفظون أنتم بالمعاملات الإدارية وبالمخاطر، ويتقاضى هو عمولة. أما الموزّع فيشتري منتجاتكم ويعيد بيعها باسمه الخاص، ويصدر الفواتير لزبائنه، ويتحمل المخاطر، ويربح من هامشه."
        },
        {
          "type": "subheading",
          "text": "هل يخزّن الموزّع منتجاتي بالضرورة؟"
        },
        {
          "type": "paragraph",
          "text": "لا. الموزّع يشتري ويعيد البيع، لكنه لا يتولى التخزين في البلد بالضرورة. إذا كنتم بحاجة إلى مخزون محلي، فاجعلوه شرطاً منذ بداية البحث واكتبوه في العقد. فكثير من الشركات التي تبحث عن «موزّع» تبحث في الواقع عمن يخزّن. وقول ذلك مبكراً يجنبكم تأهيل شركاء لا يلبون هذه الحاجة."
        },
        {
          "type": "subheading",
          "text": "كيف تجدون شريكاً تجارياً موثوقاً في المغرب العربي؟"
        },
        {
          "type": "paragraph",
          "text": "ابدؤوا بكتابة مواصفات الشريك الذي تحتاجون إليه: شراء أم عمولة، التخزين، إصدار الفواتير، المعلومات عن الزبائن النهائيين، المنطقة. ثم اعملوا على كل بلد على حدة، المغرب أو تونس أو الجزائر، بصناع قراره وقنواته. قارنوا كل جهة اتصال بالمواصفات المكتوبة قبل الحديث عن السعر. وتابعوا العلاقة على المدى الطويل بخط صفقات وتقارير اجتماعات، كما تفعلون مع مندوب موظف."
        },
        {
          "type": "subheading",
          "text": "هل يجب استهداف المغرب العربي بأكمله أم بلد واحد؟"
        },
        {
          "type": "paragraph",
          "text": "من الأفضل ترتيب أولويات بضعة أسواق وفق عرضكم، ثم التوسع. فكل بلد يتطلب عمل تنقيب خاصاً به، والشريك الموجود في أحدها لا يفتح البلدان الأخرى بالضرورة. وما تتعلمونه من السوق الأولى يفيدكم في التالية."
        },
        {
          "type": "heading",
          "text": "لنتحدث"
        },
        {
          "type": "paragraph",
          "text": "هل تبحثون عن شريك في المغرب أو تونس أو الجزائر؟ صفوا لنا منتجكم وما تنتظرونه من هذا الشريك. **سنساعدكم أولاً على تحديده، ثم على إيجاده.**"
        },
        {
          "type": "paragraph",
          "text": "[لنتحدث عن سوقكم](/ar/contact) · [مندوب التصدير: توظيف أم جهة خارجية؟](/ar/news/commercial-export-recruter-ou-externaliser)"
        }
      ]
    }
  },
  {
    "key": "marche-africain-agroalimentaire-cote-d-ivoire-maroc-senegal",
    "slug": {
      "fr": "marche-africain-agroalimentaire-cote-d-ivoire-maroc-senegal",
      "en": "african-food-industry-cote-d-ivoire-morocco-senegal",
      "ar": "marche-africain-agroalimentaire-cote-d-ivoire-maroc-senegal"
    },
    "status": "published",
    "publishedAt": "2026-12-22",
    "author": "Stéphane Allain",
    "image": null,
    "source": {
      "type": "manual",
      "url": null
    },
    "themes": [
      "export"
    ],
    "zones": [
      "africa"
    ],
    "countries": [],
    "fr": {
      "title": "Marché africain de l'agroalimentaire : Côte d'Ivoire, Maroc, Sénégal, par où entrer ?",
      "metaTitle": "Marché africain de l'agroalimentaire : 3 pays",
      "preview": "Trois marchés francophones, trois façons d'y vendre quand on fournit l'industrie agroalimentaire, avec les chiffres officiels de chaque pays.",
      "content": [
        {
          "type": "highlight",
          "text": "**Le marché africain n'existe pas. Il y a des marchés africains.**"
        },
        {
          "type": "paragraph",
          "text": "**Comment aborder le marché africain de l'agroalimentaire ?** Marché par marché. La Côte d'Ivoire, le Maroc et le Sénégal investissent tous les trois dans la transformation de leurs produits agricoles. **Mais ils n'en sont pas au même point**, et un fournisseur européen n'y rencontre ni les mêmes acheteurs, ni les mêmes calendriers."
        },
        {
          "type": "heading",
          "text": "En bref"
        },
        {
          "type": "list",
          "items": [
            "**Côte d'Ivoire.** Une industrie de transformation qui grossit vite, sur le cacao et la noix de cajou, avec des objectifs chiffrés à 2030.",
            "**Maroc.** Une industrie agroalimentaire déjà installée, où multinationales et groupes nationaux se partagent le marché.",
            "**Sénégal.** Des pôles agro-industriels en projet, portés par l'État.",
            "**Pour un fournisseur**, chaque situation appelle une prospection différente."
          ]
        },
        {
          "type": "heading",
          "text": "Côte d'Ivoire : la transformation change d'échelle"
        },
        {
          "type": "paragraph",
          "text": "Le Gouvernement ivoirien a classé l'agroalimentaire parmi **les sept grappes industrielles à développer**. C'est déjà la première branche du secteur secondaire : **23,6 % de sa valeur ajoutée en 2024**, soit 2 826,7 milliards de FCFA ([ministère de l'Économie ivoirien, DGE](https://economie-ivoirienne.ci/activites-sectorielles/agroalimentaire.html))."
        },
        {
          "type": "paragraph",
          "text": "Deux filières montrent le mouvement."
        },
        {
          "type": "list",
          "items": [
            "**Le cacao.** L'objectif est de transformer localement au moins **50 % des fèves d'ici 2030**. Le taux est passé de 28,6 % en 2016-2017 à **42,0 % en 2023-2024**, et la capacité de broyage de 730 000 à 972 040 tonnes par an.",
            "**La noix de cajou.** Premier producteur mondial, le pays vise aussi **50 % de transformation d'ici 2030**. Il en transformait 6,7 % en 2014 et **36,4 % en 2024**, avec 34 unités opérationnelles."
          ]
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **des usines s'installent et s'agrandissent.** Pour un fournisseur d'équipement, de maintenance ou d'emballage, les interlocuteurs sont les industriels de la transformation et leurs projets d'extension."
        },
        {
          "type": "heading",
          "text": "Maroc : une industrie installée, des acheteurs structurés"
        },
        {
          "type": "paragraph",
          "text": "Au Maroc, l'agroalimentaire pèse **21 % de l'emploi industriel, 24 % de la valeur ajoutée industrielle et 23 % du chiffre d'affaires de l'industrie** ([ministère de l'Industrie et du Commerce](https://www.mcinet.gov.ma/en/content/presentation-agri-food))."
        },
        {
          "type": "paragraph",
          "text": "Le même ministère cite des multinationales installées (Nestlé, Danone, Bel, Lesieur-Cristal, Mondelēz). Les entreprises à capitaux étrangers font **25 % du chiffre d'affaires du secteur**. Il souligne aussi la montée de groupes nationaux comme COPAG ou Zine."
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **le marché est mature.** Vous y vendez à des acheteurs organisés, qui comparent. La question n'est pas d'ouvrir le marché, mais de trouver votre place face aux fournisseurs déjà référencés."
        },
        {
          "type": "heading",
          "text": "Sénégal : des pôles agro-industriels en construction"
        },
        {
          "type": "paragraph",
          "text": "Le Sénégal mise sur des **agropoles**. La brochure officielle de l'agence de promotion des investissements (APIX, mai 2025) en présente trois : **Agropole Nord** (Louga, Saint-Louis, Matam, 189 milliards de FCFA), **Agropole Ouest** (Thiès et Dakar, 54 milliards) et **Agropole Est** (Tambacounda et Kédougou, 95 milliards). Elle décrit aussi un pôle agro-industriel intégré à Médina Yoro Foula, dans la région de Kolda ([APIX, « Investir au Sénégal »](https://www.ice.it/it/sites/default/files/inline-files/APIX%20Brochure_InvestirAuSENEGAL_FR_22052025.pdf))."
        },
        {
          "type": "paragraph",
          "text": "Autrement dit : **ici, vous entrez par les projets.** Les interlocuteurs sont les porteurs de ces pôles et les entreprises qui viendront s'y installer."
        },
        {
          "type": "heading",
          "text": "Trois marchés, trois prospections"
        },
        {
          "type": "list",
          "items": [
            "**Côte d'Ivoire.** Suivre les industriels qui augmentent leurs capacités, et arriver au moment de leurs investissements.",
            "**Maroc.** Identifier les acheteurs des groupes installés et ce qui vous distingue des fournisseurs qu'ils ont déjà.",
            "**Sénégal.** Connaître les projets d'agropoles et les acteurs qui les portent, avant les appels d'offres."
          ]
        },
        {
          "type": "paragraph",
          "text": "C'est ce que nous appelons travailler **marché par marché**. La même offre, trois façons de la présenter."
        },
        {
          "type": "heading",
          "text": "Ce que nous voyons sur le terrain"
        },
        {
          "type": "paragraph",
          "text": "Notre base compte **plus de 7 000 décideurs qualifiés sur plus de 20 marchés** en Afrique et au Moyen-Orient. **Plus de 30 entreprises** nous ont déjà confié leur développement commercial."
        },
        {
          "type": "paragraph",
          "text": "Pour un acteur européen du B2B, nous avons démarré **un accompagnement prévu pour 6 mois**. Il est **renouvelé depuis plus d'un an** : des marchés mieux compris, des partenaires identifiés, un pipeline structuré, et déjà **plus de 100 K€ de commandes confirmées**."
        },
        {
          "type": "paragraph",
          "text": "Parce que l'Afrique n'est pas un marché.\nC'est une suite de marchés à ouvrir un par un."
        },
        {
          "type": "heading",
          "text": "Questions fréquentes"
        },
        {
          "type": "subheading",
          "text": "Quel pays d'Afrique francophone choisir pour vendre à l'agroalimentaire ?"
        },
        {
          "type": "paragraph",
          "text": "Cela dépend de ce que vous vendez. La Côte d'Ivoire convient à qui accompagne une industrie de transformation en croissance, notamment sur le cacao et la noix de cajou. Le Maroc convient à qui peut se mesurer à des fournisseurs déjà référencés auprès d'acheteurs structurés. Le Sénégal convient à qui peut suivre des projets d'agropoles sur la durée. Dans tous les cas, mieux vaut prioriser quelques marchés avant d'étendre."
        },
        {
          "type": "subheading",
          "text": "La Côte d'Ivoire transforme-t-elle son cacao sur place ?"
        },
        {
          "type": "paragraph",
          "text": "En partie, et de plus en plus. Selon le ministère de l'Économie ivoirien, le taux de transformation locale des fèves est passé de 28,6 % en 2016-2017 à 42,0 % en 2023-2024. L'objectif du Gouvernement est d'atteindre au moins 50 % d'ici 2030, avec une capacité de broyage installée de 972 040 tonnes par an."
        },
        {
          "type": "subheading",
          "text": "Que sont les agropoles du Sénégal ?"
        },
        {
          "type": "paragraph",
          "text": "Ce sont des pôles agro-industriels portés par l'État pour transformer les produits agricoles sur place. La brochure officielle de l'APIX présente trois projets : l'Agropole Nord, l'Agropole Ouest et l'Agropole Est, avec des budgets de 54 à 189 milliards de FCFA selon le pôle."
        },
        {
          "type": "subheading",
          "text": "Faut-il prospecter toute l'Afrique francophone d'un coup ?"
        },
        {
          "type": "paragraph",
          "text": "Non. Chaque pays a ses décideurs, ses circuits d'achat et son calendrier d'investissement. Mieux vaut commencer par un ou deux marchés, y identifier les bons interlocuteurs, puis étendre avec ce que les premiers vous ont appris."
        },
        {
          "type": "heading",
          "text": "Échangeons"
        },
        {
          "type": "paragraph",
          "text": "Vous fournissez l'industrie agroalimentaire et vous hésitez entre plusieurs marchés africains ? Décrivez-nous votre offre. **Nous vous dirons par quel marché commencer, et avec qui.**"
        },
        {
          "type": "paragraph",
          "text": "[Parlons de votre marché](/contact) · [Trouver un partenaire en Afrique du Nord](/news/trouver-partenaire-commercial-afrique-du-nord)"
        }
      ]
    },
    "en": {
      "title": "African food industry: Côte d'Ivoire, Morocco or Senegal, where to enter?",
      "metaTitle": "African food industry: 3 markets to enter",
      "preview": "Three French-speaking markets, three ways to sell when you supply the food industry, with the official figures for each country.",
      "content": [
        {
          "type": "highlight",
          "text": "**There is no such thing as the African market. There are African markets.**"
        },
        {
          "type": "paragraph",
          "text": "**How should you approach the African food industry?** Market by market. Côte d'Ivoire, Morocco and Senegal are all investing in processing their own agricultural products. **But they are not at the same stage**, and a European supplier will meet neither the same buyers nor the same timelines."
        },
        {
          "type": "heading",
          "text": "In short"
        },
        {
          "type": "list",
          "items": [
            "**Côte d'Ivoire.** A processing industry that is growing fast, on cocoa and cashew nuts, with published targets for 2030.",
            "**Morocco.** An established food industry, shared between multinationals and national groups.",
            "**Senegal.** Agro-industrial hubs at project stage, led by the state.",
            "**For a supplier**, each situation calls for a different kind of prospecting."
          ]
        },
        {
          "type": "heading",
          "text": "Côte d'Ivoire: processing is changing scale"
        },
        {
          "type": "paragraph",
          "text": "The Ivorian government has named the food industry one of **seven industrial clusters to develop**. It is already the largest branch of the secondary sector: **23.6% of its value added in 2024**, or 2,826.7 billion CFA francs ([Ivorian Ministry of Economy, DGE, in French](https://economie-ivoirienne.ci/activites-sectorielles/agroalimentaire.html))."
        },
        {
          "type": "paragraph",
          "text": "Two product chains show the trend."
        },
        {
          "type": "list",
          "items": [
            "**Cocoa.** The target is to process at least **50% of the beans locally by 2030**. The rate rose from 28.6% in 2016-2017 to **42.0% in 2023-2024**, and grinding capacity from 730,000 to 972,040 tonnes a year.",
            "**Cashew nuts.** The world's largest producer is also aiming for **50% local processing by 2030**. It processed 6.7% in 2014 and **36.4% in 2024**, with 34 units in operation."
          ]
        },
        {
          "type": "paragraph",
          "text": "In other words: **factories are opening and expanding.** If you supply equipment, maintenance or packaging, the people to talk to are the processing manufacturers and their expansion projects."
        },
        {
          "type": "heading",
          "text": "Morocco: an established industry with structured buyers"
        },
        {
          "type": "paragraph",
          "text": "In Morocco, the food industry accounts for **21% of industrial jobs, 24% of industrial value added and 23% of industrial revenue** ([Ministry of Industry and Trade](https://www.mcinet.gov.ma/en/content/presentation-agri-food))."
        },
        {
          "type": "paragraph",
          "text": "The same ministry names multinationals already in place (Nestlé, Danone, Bel, Lesieur-Cristal, Mondelēz). Companies with foreign capital generate **25% of the sector's revenue**. It also points to the rise of national groups such as COPAG and Zine."
        },
        {
          "type": "paragraph",
          "text": "In other words: **the market is mature.** You are selling to organised buyers who compare. The challenge is not to open the market but to find your place among suppliers who are already listed."
        },
        {
          "type": "heading",
          "text": "Senegal: agro-industrial hubs in the making"
        },
        {
          "type": "paragraph",
          "text": "Senegal is betting on **agropoles**. The official brochure of its investment promotion agency (APIX, May 2025) presents three: **Agropole Nord** (Louga, Saint-Louis, Matam, 189 billion CFA francs), **Agropole Ouest** (Thiès and Dakar, 54 billion) and **Agropole Est** (Tambacounda and Kédougou, 95 billion). It also describes an integrated agro-industrial hub in Médina Yoro Foula, in the Kolda region ([APIX, \"Investir au Sénégal\", in French](https://www.ice.it/it/sites/default/files/inline-files/APIX%20Brochure_InvestirAuSENEGAL_FR_22052025.pdf))."
        },
        {
          "type": "paragraph",
          "text": "In other words: **here, you enter through projects.** The people to talk to are those leading these hubs and the companies that will set up there."
        },
        {
          "type": "heading",
          "text": "Three markets, three ways to prospect"
        },
        {
          "type": "list",
          "items": [
            "**Côte d'Ivoire.** Follow the manufacturers who are adding capacity, and arrive when they are investing.",
            "**Morocco.** Identify the buyers in the established groups, and what sets you apart from the suppliers they already have.",
            "**Senegal.** Know the agropole projects and the people leading them, before the calls for tenders."
          ]
        },
        {
          "type": "paragraph",
          "text": "This is what we mean by working **market by market**. The same offer, presented in three ways."
        },
        {
          "type": "heading",
          "text": "What we see on the ground"
        },
        {
          "type": "paragraph",
          "text": "Our database holds **more than 7,000 qualified decision-makers across more than 20 markets** in Africa and the Middle East. **More than 30 companies** have already trusted us with their business development."
        },
        {
          "type": "paragraph",
          "text": "For a European B2B company, we started **a mission planned for 6 months**. It has been **renewed for more than a year**: markets that are better understood, partners identified, a structured pipeline, and already **more than €100K in confirmed orders**."
        },
        {
          "type": "paragraph",
          "text": "Because Africa is not one market.\nIt is a series of markets, opened one at a time."
        },
        {
          "type": "heading",
          "text": "Frequently asked questions"
        },
        {
          "type": "subheading",
          "text": "Which French-speaking African country should you choose to sell to the food industry?"
        },
        {
          "type": "paragraph",
          "text": "It depends on what you sell. Côte d'Ivoire suits suppliers who support a growing processing industry, particularly in cocoa and cashew nuts. Morocco suits those who can compete with suppliers already listed by structured buyers. Senegal suits those who can follow agropole projects over time. In every case, it is better to prioritise a few markets before extending."
        },
        {
          "type": "subheading",
          "text": "Does Côte d'Ivoire process its cocoa locally?"
        },
        {
          "type": "paragraph",
          "text": "Partly, and more and more. According to the Ivorian Ministry of Economy, the share of beans processed locally rose from 28.6% in 2016-2017 to 42.0% in 2023-2024. The government's target is at least 50% by 2030, with an installed grinding capacity of 972,040 tonnes a year."
        },
        {
          "type": "subheading",
          "text": "What are Senegal's agropoles?"
        },
        {
          "type": "paragraph",
          "text": "They are agro-industrial hubs led by the state to process agricultural products locally. The official APIX brochure presents three projects, Agropole Nord, Agropole Ouest and Agropole Est, with budgets of 54 to 189 billion CFA francs depending on the hub."
        },
        {
          "type": "subheading",
          "text": "Should you prospect all of French-speaking Africa at once?"
        },
        {
          "type": "paragraph",
          "text": "No. Each country has its own decision-makers, buying channels and investment timeline. It is better to start with one or two markets, identify the right contacts there, then extend with what the first ones taught you."
        },
        {
          "type": "heading",
          "text": "Let's talk"
        },
        {
          "type": "paragraph",
          "text": "Do you supply the food industry and hesitate between several African markets? Tell us about your offer. **We will tell you which market to start with, and with whom.**"
        },
        {
          "type": "paragraph",
          "text": "[Talk to us about your market](/en/contact) · [Finding a partner in North Africa](/en/news/finding-commercial-partners-north-africa)"
        }
      ]
    },
    "ar": {
      "title": "السوق الأفريقية للصناعات الغذائية: كوت ديفوار أم المغرب أم السنغال، من أين تدخلون؟",
      "metaTitle": "السوق الأفريقية للصناعات الغذائية: 3 بلدان",
      "preview": "ثلاث أسواق ناطقة بالفرنسية، وثلاث طرق للبيع فيها عندما تورّدون للصناعات الغذائية. الأرقام الرسمية لكل بلد، وما تغيّره في تنقيبكم التجاري.",
      "content": [
        {
          "type": "highlight",
          "text": "**لا توجد سوق أفريقية واحدة، بل أسواق أفريقية.**"
        },
        {
          "type": "paragraph",
          "text": "**كيف تدخلون السوق الأفريقية للصناعات الغذائية؟** سوقاً بسوق. تستثمر كوت ديفوار والمغرب والسنغال جميعها في تحويل منتجاتها الزراعية. **لكنها ليست في المرحلة نفسها**، ولن يجد المورّد الأوروبي فيها المشترين أنفسهم ولا الجداول الزمنية نفسها."
        },
        {
          "type": "heading",
          "text": "باختصار"
        },
        {
          "type": "list",
          "items": [
            "**كوت ديفوار.** صناعة تحويلية تنمو بسرعة في الكاكاو والكاجو، بأهداف رقمية لعام 2030.",
            "**المغرب.** صناعة غذائية راسخة تتقاسمها شركات متعددة الجنسيات ومجموعات وطنية.",
            "**السنغال.** أقطاب زراعية صناعية قيد الإعداد تقودها الدولة.",
            "**بالنسبة إلى المورّد**، تتطلب كل حالة تنقيباً تجارياً مختلفاً."
          ]
        },
        {
          "type": "heading",
          "text": "كوت ديفوار: التحويل يغيّر حجمه"
        },
        {
          "type": "paragraph",
          "text": "صنّفت الحكومة الإيفوارية الصناعات الغذائية ضمن **التجمعات الصناعية السبعة المطلوب تطويرها**. وهي بالفعل الفرع الأول في القطاع الثانوي: **23.6% من قيمته المضافة في عام 2024**، أي 2826.7 مليار فرنك أفريقي ([وزارة الاقتصاد الإيفوارية، DGE، بالفرنسية](https://economie-ivoirienne.ci/activites-sectorielles/agroalimentaire.html))."
        },
        {
          "type": "paragraph",
          "text": "ويظهر هذا التحول في سلسلتي إنتاج."
        },
        {
          "type": "list",
          "items": [
            "**الكاكاو.** الهدف هو تحويل **50% على الأقل من الحبوب محلياً بحلول عام 2030**. وقد ارتفعت النسبة من 28.6% في موسم 2016-2017 إلى **42.0% في موسم 2023-2024**، وارتفعت طاقة الطحن من 730000 إلى 972040 طناً في السنة.",
            "**الكاجو.** البلد هو المنتج الأول في العالم، ويستهدف أيضاً **تحويل 50% بحلول عام 2030**. وكان يحوّل 6.7% في عام 2014 ثم **36.4% في عام 2024**، بفضل 34 وحدة عاملة."
          ]
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **مصانع تُنشأ وأخرى تتوسع.** إذا كنتم تورّدون المعدات أو الصيانة أو التغليف، فمحاوروكم هم مصنّعو التحويل ومشاريع توسعهم."
        },
        {
          "type": "heading",
          "text": "المغرب: صناعة راسخة ومشترون منظمون"
        },
        {
          "type": "paragraph",
          "text": "في المغرب، تمثل الصناعات الغذائية **21% من الوظائف الصناعية، و24% من القيمة المضافة الصناعية، و23% من رقم أعمال الصناعة** ([وزارة الصناعة والتجارة، بالإنجليزية](https://www.mcinet.gov.ma/en/content/presentation-agri-food))."
        },
        {
          "type": "paragraph",
          "text": "وتذكر الوزارة نفسها شركات متعددة الجنسيات موجودة في البلد (Nestlé وDanone وBel وLesieur-Cristal وMondelēz). وتحقق الشركات ذات الرأسمال الأجنبي **25% من رقم أعمال القطاع**. كما تشير إلى صعود مجموعات وطنية مثل COPAG وZine."
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **السوق ناضجة.** تبيعون فيها لمشترين منظمين يقارنون العروض. والمسألة ليست فتح السوق، بل إيجاد مكانكم أمام المورّدين المعتمدين مسبقاً."
        },
        {
          "type": "heading",
          "text": "السنغال: أقطاب زراعية صناعية في طور البناء"
        },
        {
          "type": "paragraph",
          "text": "تراهن السنغال على **الأقطاب الزراعية الصناعية (agropoles)**. ويعرض الكتيب الرسمي لوكالة ترويج الاستثمار (APIX، مايو 2025) ثلاثة منها: **قطب الشمال** (لوغا وسان لويس وماتام، 189 مليار فرنك أفريقي)، و**قطب الغرب** (تييس وداكار، 54 ملياراً)، و**قطب الشرق** (تامباكوندا وكيدوغو، 95 ملياراً). ويصف أيضاً قطباً زراعياً صناعياً متكاملاً في ميدينا يورو فولا، بمنطقة كولدا ([كتيب APIX، بالفرنسية](https://www.ice.it/it/sites/default/files/inline-files/APIX%20Brochure_InvestirAuSENEGAL_FR_22052025.pdf))."
        },
        {
          "type": "paragraph",
          "text": "بعبارة أخرى: **هنا تدخلون من باب المشاريع.** محاوروكم هم القائمون على هذه الأقطاب والشركات التي ستستقر فيها."
        },
        {
          "type": "heading",
          "text": "ثلاث أسواق، وثلاث طرق للتنقيب"
        },
        {
          "type": "list",
          "items": [
            "**كوت ديفوار.** متابعة المصنّعين الذين يزيدون طاقاتهم، والوصول في وقت استثماراتهم.",
            "**المغرب.** تحديد المشترين في المجموعات الراسخة، وما يميزكم عن مورّديهم الحاليين.",
            "**السنغال.** معرفة مشاريع الأقطاب والجهات القائمة عليها، قبل طلبات العروض."
          ]
        },
        {
          "type": "paragraph",
          "text": "هذا ما نسميه العمل **سوقاً بسوق**: العرض نفسه، بثلاث طرق لتقديمه."
        },
        {
          "type": "heading",
          "text": "ما نراه في الميدان"
        },
        {
          "type": "paragraph",
          "text": "تضم قاعدة بياناتنا **أكثر من 7000 صانع قرار مؤهل في أكثر من 20 سوقاً** في أفريقيا والشرق الأوسط. وقد أوكلت إلينا **أكثر من 30 شركة** تطويرها التجاري."
        },
        {
          "type": "paragraph",
          "text": "لصالح شركة أوروبية تعمل في مجال التعامل بين الشركات، بدأنا **مهمة مرافقة مقررة لمدة 6 أشهر**. وهي **تُجدَّد منذ أكثر من عام**: أسواق أصبحت مفهومة بشكل أفضل، وشركاء تم تحديدهم، وخط صفقات منظم، و**أكثر من 100 ألف يورو من الطلبيات المؤكدة** حتى الآن."
        },
        {
          "type": "paragraph",
          "text": "لأن أفريقيا ليست سوقاً واحدة.\nإنها أسواق متتالية تُفتح واحدة تلو الأخرى."
        },
        {
          "type": "heading",
          "text": "أسئلة شائعة"
        },
        {
          "type": "subheading",
          "text": "أي بلد أفريقي ناطق بالفرنسية تختارون للبيع للصناعات الغذائية؟"
        },
        {
          "type": "paragraph",
          "text": "يتوقف ذلك على ما تبيعونه. تناسب كوت ديفوار من يرافق صناعة تحويلية متنامية، ولا سيما في الكاكاو والكاجو. ويناسب المغرب من يستطيع منافسة مورّدين معتمدين لدى مشترين منظمين. وتناسب السنغال من يستطيع متابعة مشاريع الأقطاب الزراعية الصناعية على المدى الطويل. وفي كل الحالات، من الأفضل ترتيب أولويات بضعة أسواق قبل التوسع."
        },
        {
          "type": "subheading",
          "text": "هل تحوّل كوت ديفوار الكاكاو محلياً؟"
        },
        {
          "type": "paragraph",
          "text": "جزئياً، وبنسبة متزايدة. وفقاً لوزارة الاقتصاد الإيفوارية، ارتفعت نسبة تحويل الحبوب محلياً من 28.6% في موسم 2016-2017 إلى 42.0% في موسم 2023-2024. وتستهدف الحكومة بلوغ 50% على الأقل بحلول عام 2030، بطاقة طحن قائمة تبلغ 972040 طناً في السنة."
        },
        {
          "type": "subheading",
          "text": "ما هي الأقطاب الزراعية الصناعية في السنغال؟"
        },
        {
          "type": "paragraph",
          "text": "هي أقطاب تقودها الدولة لتحويل المنتجات الزراعية محلياً. ويعرض الكتيب الرسمي لوكالة APIX ثلاثة مشاريع: قطب الشمال وقطب الغرب وقطب الشرق، بميزانيات تتراوح بين 54 و189 مليار فرنك أفريقي حسب القطب."
        },
        {
          "type": "subheading",
          "text": "هل يجب التنقيب في كل أفريقيا الناطقة بالفرنسية دفعة واحدة؟"
        },
        {
          "type": "paragraph",
          "text": "لا. لكل بلد صناع قراره وقنوات شرائه وجدوله الاستثماري. من الأفضل البدء بسوق أو سوقين، وتحديد المحاورين المناسبين فيهما، ثم التوسع بما تعلمتموه منهما."
        },
        {
          "type": "heading",
          "text": "لنتحدث"
        },
        {
          "type": "paragraph",
          "text": "هل تورّدون للصناعات الغذائية وتترددون بين عدة أسواق أفريقية؟ صفوا لنا عرضكم. **سنقول لكم بأي سوق تبدؤون، ومع من.**"
        },
        {
          "type": "paragraph",
          "text": "[لنتحدث عن سوقكم](/ar/contact) · [إيجاد شريك في شمال أفريقيا](/ar/news/trouver-partenaire-commercial-afrique-du-nord)"
        }
      ]
    }
  },
];
