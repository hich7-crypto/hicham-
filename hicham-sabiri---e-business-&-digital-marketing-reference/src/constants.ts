import { SiteContent } from './types';

export const CONTENT: Record<'en' | 'fr', SiteContent> = {
  en: {
    nav: {
      home: 'Home',
      ebusiness: 'E-business',
      marketing: 'Digital Marketing',
    },
    home: {
      hero: {
        title: 'E-business & Digital Marketing: The Integrated Frontier',
        subtitle: 'Exploring the symbiotic relationship between digital infrastructure and strategic market engagement.',
        email: 'Contact@hichamsabiri.com',
        linkedin: 'https://www.linkedin.com/in/hichamsabiri/',
        image: 'https://blogger.googleusercontent.com/img/a/AVvXsEhCrkY0MdpHMQXTaMf1U5soMSwv8ll3iMS54-jXIittnQ7TfHB-ivvsErUsNORBraA2aGfhMGtE1Ht2S7woYpLTlDVmxGVg-TRk0UoBh2GkDI0ayChRG7uaYOK31rYjVHjrJ4-MpkbzqUxFUlFzp6e4IWcHcmDnHFU64w2OUCSaCLdK3SCk-cXOYZcYG5eB=w302-h302',
      },
      sections: [],
    },
    ebusiness: {
      hero: {
        title: 'E-business Infrastructures & Strategies',
        subtitle: 'Deep-dive into the architectural models and strategic frameworks of electronic business.',
        badge: 'E-business',
      },
      sections: [
        {
          title: 'Core Business Models & Network Effects',
          content: [
            'B2B (Business-to-Business): Focusing on e-procurement, supply chain management, and EDI (Electronic Data Interchange). This model represents the largest volume of e-business transactions, driven by efficiency and cost-reduction in corporate sourcing. Modern B2B platforms are increasingly adopting B2C-like user experiences to meet the expectations of professional buyers.',
            'B2C (Business-to-Consumer): The most visible form of e-business, encompassing retail, digital services, and direct-to-consumer (DTC) brands. Success here depends on UX/UI excellence, personalization, and logistics optimization. The "Amazon effect" has set high standards for delivery speed and customer service.',
            'Marketplaces: Multi-sided platforms that facilitate transactions between third-party buyers and sellers. They thrive on liquidity and trust mechanisms. The strategic challenge for marketplaces is managing the "chicken-and-egg" problem—attracting enough sellers to entice buyers, and vice versa.',
          ],
        },
        {
          title: 'Supply Chain Digitization & Resilience',
          content: [
            'The modern e-business infrastructure relies on a fully digitized supply chain. Real-time visibility, predictive analytics for inventory management, and automated fulfillment systems are baseline requirements. The shift from "Just-in-Time" to "Just-in-Case" inventory models, accelerated by global disruptions, requires sophisticated digital twins of the supply chain.',
            'Blockchain technology is being explored for traceability and transparency in complex global supply chains. By providing an immutable ledger of transactions, blockchain can reduce friction, fraud, and administrative costs in international trade, particularly in industries like pharmaceuticals and luxury goods.',
          ],
        },
        {
          title: 'Social Commerce & The Future of Retail',
          content: [
            'Social commerce—the integration of e-commerce within social media platforms—is blurring the lines between discovery and purchase. Live shopping, influencer-driven sales, and community-based commerce are redefining the customer journey, making it more interactive and immediate.',
            'The future of retail is omnichannel, where the physical and digital worlds are seamlessly integrated. Technologies like Augmented Reality (AR) for virtual try-ons and IoT-enabled smart stores are creating immersive shopping experiences that bridge the gap between the convenience of online shopping and the tactile nature of physical retail.',
          ],
        },
      ],
    },
    marketing: {
      hero: {
        title: 'Digital Marketing Mastery',
        subtitle: 'Advanced tactics and performance metrics for the modern digital ecosystem.',
        badge: 'Marketing',
      },
      sections: [
        {
          title: 'The Performance Marketing Funnel',
          content: [
            'SEO (Search Engine Optimization): A multi-faceted discipline involving technical optimization (site speed, crawlability), on-page content relevance (semantic search, intent mapping), and off-page authority building. As search engines evolve into "answer engines" powered by AI, the focus is shifting from keyword matching to topical authority and user intent satisfaction.',
            'SEM & Paid Media: Leveraging intent-based search advertising and behavioral-based social media ads. Success is measured through bidding efficiency, Quality Score optimization, and conversion rate optimization (CRO). The rise of automated bidding and AI-generated creative is transforming the role of the media buyer from manual execution to strategic oversight.',
            'Growth Hacking: A data-driven approach to marketing that focuses on the entire AARRR funnel (Acquisition, Activation, Retention, Referral, Revenue). It prioritizes rapid experimentation across marketing channels and product development to find the most efficient ways to grow a business.',
          ],
        },
        {
          title: 'The First-Party Data Revolution',
          content: [
            'The impending obsolescence of third-party cookies is forcing a fundamental shift in digital marketing. Marketers must now prioritize the collection and activation of first-party data—information collected directly from their own audience. This requires building deeper, trust-based relationships with customers.',
            'Customer Data Platforms (CDPs) are becoming essential tools for unifying fragmented data sources and creating a single, actionable view of the customer. This enables highly personalized marketing at scale, which is critical for maintaining relevance in a crowded digital landscape.',
          ],
        },
        {
          title: 'Critical Performance Metrics & ROI',
          content: [
            'KPIs (Key Performance Indicators): Defining success through measurable values. Common metrics include CTR (Click-Through Rate), CPC (Cost Per Click), and CVR (Conversion Rate). However, sophisticated marketers are moving beyond these "vanity metrics" to focus on business-level outcomes.',
            'LTV/CAC Ratio: The ultimate measure of business sustainability. Customer Lifetime Value (LTV) must significantly exceed Customer Acquisition Cost (CAC) to ensure long-term profitability. A healthy ratio (typically 3:1 or higher) indicates a scalable and efficient marketing engine.',
            'Neuromarketing & Behavioral Economics: Understanding the psychological drivers of consumer behavior is becoming increasingly important. By applying principles like social proof, scarcity, and loss aversion, marketers can design more effective digital experiences that resonate with the subconscious mind.',
          ],
        },
      ],
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      ebusiness: 'E-business',
      marketing: 'Marketing Digital',
    },
    home: {
      hero: {
        title: 'E-business & Marketing Digital : La Frontière Intégrée',
        subtitle: 'Explorer la relation symbiotique entre l\'infrastructure numérique et l\'engagement stratégique sur le marché.',
        email: 'Contact@hichamsabiri.com',
        linkedin: 'https://www.linkedin.com/in/hichamsabiri/',
        image: 'https://blogger.googleusercontent.com/img/a/AVvXsEhCrkY0MdpHMQXTaMf1U5soMSwv8ll3iMS54-jXIittnQ7TfHB-ivvsErUsNORBraA2aGfhMGtE1Ht2S7woYpLTlDVmxGVg-TRk0UoBh2GkDI0ayChRG7uaYOK31rYjVHjrJ4-MpkbzqUxFUlFzp6e4IWcHcmDnHFU64w2OUCSaCLdK3SCk-cXOYZcYG5eB=w302-h302',
      },
      sections: [],
    },
    ebusiness: {
      hero: {
        title: 'Infrastructures et Stratégies E-business',
        subtitle: 'Plongée profonde dans les modèles architecturaux et les cadres stratégiques du commerce électronique.',
        badge: 'E-business',
      },
      sections: [
        {
          title: 'Modèles Commerciaux Fondamentaux et Effets de Réseau',
          content: [
            'B2B (Business-to-Business) : Focus sur l\'e-procurement, la gestion de la chaîne d\'approvisionnement et l\'EDI (Electronic Data Interchange). Ce modèle représente le plus gros volume de transactions e-business, stimulé par l\'efficacité et la réduction des coûts dans les achats d\'entreprise.',
            'B2C (Business-to-Consumer) : La forme la plus visible de l\'e-business, englobant le commerce de détail, les services numériques et les marques direct-to-consumer (DTC). Le succès dépend de l\'excellence de l\'UX/UI, de la personnalisation et de l\'optimisation logistique.',
            'Marketplaces : Plateformes multi-faces qui facilitent les transactions entre acheteurs et vendeurs tiers. Elles prospèrent grâce à la liquidité et aux mécanismes de confiance. Le défi stratégique est de gérer le problème de "l\'œuf et de la poule".',
          ],
        },
        {
          title: 'Numérisation et Résilience de la Chaîne d\'Approvisionnement',
          content: [
            'L\'infrastructure e-business moderne repose sur une chaîne d\'approvisionnement entièrement numérisée. La visibilité en temps réel, l\'analyse prédictive pour la gestion des stocks et les systèmes d\'exécution automatisés sont des exigences de base.',
            'La technologie Blockchain est explorée pour la traçabilité et la transparence dans les chaînes d\'approvisionnement mondiales complexes. En fournissant un registre immuable des transactions, la blockchain peut réduire les frictions, la fraude et les coûts administratifs.',
          ],
        },
        {
          title: 'Social Commerce et Futur du Retail',
          content: [
            'Le commerce social—l\'intégration du e-commerce au sein des plateformes de médias sociaux—estompe les frontières entre découverte et achat. Le live shopping et les ventes pilotées par les influenceurs redéfinissent le parcours client.',
            'Le futur du retail est omnicanal, où les mondes physique et numérique sont intégrés de manière transparente. Des technologies comme la Réalité Augmentée (AR) pour les essayages virtuels et les magasins intelligents connectés créent des expériences d\'achat immersives.',
          ],
        },
      ],
    },
    marketing: {
      hero: {
        title: 'Maîtrise du Marketing Digital',
        subtitle: 'Tactiques avancées et indicateurs de performance pour l\'écosystème numérique moderne.',
        badge: 'Marketing',
      },
      sections: [
        {
          title: 'Le Tunnel du Marketing à la Performance',
          content: [
            'SEO (Search Engine Optimization) : Une discipline multi-facettes impliquant l\'optimisation technique, la pertinence du contenu on-page et le renforcement de l\'autorité off-page. Avec l\'évolution des moteurs de recherche vers des "moteurs de réponse" pilotés par l\'IA, l\'accent se déplace vers l\'autorité thématique.',
            'SEM & Paid Media : Exploitation de la publicité sur les moteurs de recherche basée sur l\'intention et des publicités sur les réseaux sociaux. Le succès est mesuré par l\'efficacité des enchères et l\'optimisation du Quality Score.',
            'Growth Hacking : Une approche du marketing basée sur les données qui se concentre sur l\'ensemble du tunnel AARRR (Acquisition, Activation, Rétention, Recommandation, Revenu).',
          ],
        },
        {
          title: 'La Révolution des Données First-Party',
          content: [
            'L\'obsolescence imminente des cookies tiers force un changement fondamental dans le marketing digital. Les marketeurs doivent désormais donner la priorité à la collecte et à l\'activation des données first-party—informations collectées directement auprès de leur propre audience.',
            'Les Customer Data Platforms (CDP) deviennent des outils essentiels pour unifier les sources de données fragmentées et créer une vue unique et exploitable du client. Cela permet un marketing hautement personnalisé à grande échelle.',
          ],
        },
        {
          title: 'Indicateurs de Performance Critiques et ROI',
          content: [
            'KPIs (Indicateurs Clés de Performance) : Définir le succès par des valeurs mesurables. Les métriques courantes incluent le CTR, le CPC et le CVR. Cependant, les marketeurs sophistiqués se concentrent désormais sur les résultats au niveau de l\'entreprise.',
            'Ratio LTV/CAC : La mesure ultime de la durabilité de l\'entreprise. La valeur à vie du client (LTV) doit dépasser de manière significative le coût d\'acquisition client (CAC). Un ratio sain (généralement 3:1 ou plus) indique un moteur marketing évolutif.',
            'Neuromarketing et Économie Comportementale : Comprendre les moteurs psychologiques du comportement des consommateurs devient de plus en plus important. En appliquant des principes comme la preuve sociale et l\'aversion à la perte, les marketeurs peuvent concevoir des expériences plus efficaces.',
          ],
        },
      ],
    },
  },
};
