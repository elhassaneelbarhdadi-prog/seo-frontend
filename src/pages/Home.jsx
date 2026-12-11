
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";

export default function Home() {
    const { lang = "fr" } = useParams();

    const canonicalUrl = `https://referenciaseo.com/${lang}/`;

    const tools = [
        {
            icon: "🔎",
            title: "Analyse de mots-clés",
            description:
                "Étudiez les mots-clés, découvrez les recherches des internautes et identifiez des opportunités SEO."
        },
        {
            icon: "📊",
            title: "Analyse de la concurrence",
            description:
                "Comparez les opportunités de référencement et identifiez des pistes pour développer votre visibilité."
        },
        {
            icon: "🛍️",
            title: "Recherche de niches e-commerce",
            description:
                "Explorez des idées de marchés, recherchez des expressions pertinentes et préparez votre stratégie de boutique en ligne."
        },
        {
            icon: "✍️",
            title: "Optimisation de contenu",
            description:
                "Utilisez vos recherches de mots-clés pour préparer vos titres, descriptions et contenus SEO."
        }
    ];

    const businessBenefits = [
        {
            icon: "🏪",
            title: "Une vitrine professionnelle",
            description:
                "Présentez votre entreprise, vos prestations, vos coordonnées et votre savoir-faire."
        },
        {
            icon: "📍",
            title: "Une visibilité locale",
            description:
                "Facilitez la découverte de votre activité par les internautes qui recherchent un professionnel."
        },
        {
            icon: "🚀",
            title: "Une présence en ligne",
            description:
                "Disposez d'une fiche métier dédiée pour présenter votre entreprise dans notre annuaire."
        }
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900">

            <Helmet>
                <html lang={lang} />

                <title>
                    Referencia SEO | Outils SEO, mots-clés et annuaire professionnel
                </title>

                <meta
                    name="description"
                    content="Referencia SEO réunit des outils SEO pour analyser les mots-clés, explorer les niches e-commerce et optimiser vos contenus, ainsi qu'un annuaire professionnel pour développer la visibilité des entreprises."
                />

                <meta name="robots" content="index, follow" />

                <link rel="canonical" href={canonicalUrl} />

                <meta
                    property="og:title"
                    content="Referencia SEO | Votre plateforme SEO et annuaire professionnel"
                />

                <meta
                    property="og:description"
                    content="Analysez vos mots-clés, recherchez des niches e-commerce et présentez votre entreprise dans notre annuaire professionnel."
                />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:site_name" content="Referencia SEO" />
                <meta property="og:locale" content="fr_FR" />
            </Helmet>

            {/* HERO PRINCIPAL */}
            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-blue-600 to-purple-700 text-white">

                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-white blur-3xl" />
                    <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-300 blur-3xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">

                    <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur">
                        ✨ Votre plateforme pour développer votre visibilité
                    </span>

                    <h1 className="mt-8 text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
                        Développez votre visibilité
                        <span className="block text-indigo-200">
                            avec Referencia SEO
                        </span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-3xl text-lg md:text-xl leading-relaxed text-indigo-100">
                        Analysez les mots-clés, explorez les opportunités
                        e-commerce, optimisez vos contenus et présentez
                        votre entreprise dans notre annuaire professionnel.
                        Tous vos outils pour travailler votre présence en ligne.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">

                        <Link
                            to={`/${lang}/free-analyzer`}
                            className="rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
                        >
                            🔎 Découvrir les outils SEO
                        </Link>

                        <Link
                            to={`/${lang}/referencer-mon-entreprise`}
                            className="rounded-xl border-2 border-white/70 bg-white/10 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-indigo-700"
                        >
                            🏢 Référencer mon entreprise
                        </Link>

                    </div>

                    <p className="mt-7 text-sm text-indigo-100">
                        🎁 Découvrez nos outils avec 5 analyses SEO gratuites.
                    </p>

                </div>
            </section>

            {/* DEUX UNIVERS */}
            <section className="relative z-10 -mt-10 px-6">

                <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">

                    <Link
                        to={`/${lang}/free-analyzer`}
                        className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl md:p-10"
                    >
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
                            📈
                        </div>

                        <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                            Univers SEO
                        </span>

                        <h2 className="mt-3 text-2xl font-extrabold">
                            Analysez et développez votre stratégie SEO
                        </h2>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Trouvez des mots-clés, étudiez les opportunités,
                            explorez des niches e-commerce et préparez
                            vos contenus pour le référencement naturel.
                        </p>

                        <span className="mt-7 inline-flex items-center gap-2 font-bold text-indigo-600">
                            Découvrir les outils SEO
                            <span className="transition group-hover:translate-x-2">→</span>
                        </span>
                    </Link>

                    <Link
                        to={`/${lang}/annuaire`}
                        className="group rounded-3xl border border-gray-100 bg-white p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl md:p-10"
                    >
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
                            🏢
                        </div>

                        <span className="text-sm font-bold uppercase tracking-wider text-purple-600">
                            Univers professionnel
                        </span>

                        <h2 className="mt-3 text-2xl font-extrabold">
                            Faites connaître votre entreprise
                        </h2>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            Créez une vitrine professionnelle, présentez
                            vos services et développez votre présence
                            dans notre annuaire d'entreprises.
                        </p>

                        <span className="mt-7 inline-flex items-center gap-2 font-bold text-purple-600">
                            Découvrir l'annuaire
                            <span className="transition group-hover:translate-x-2">→</span>
                        </span>
                    </Link>

                </div>
            </section>

            {/* OUTILS SEO */}
            <section className="px-6 py-24">

                <div className="mx-auto max-w-6xl">

                    <div className="mx-auto mb-16 max-w-3xl text-center">

                        <span className="rounded-full bg-indigo-100 px-5 py-2 text-sm font-bold text-indigo-700">
                            🔎 Outils SEO
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold leading-tight md:text-4xl">
                            Trouvez les bons mots-clés pour développer votre visibilité
                        </h2>

                        <p className="mt-6 text-lg leading-relaxed text-gray-600">
                            Que vous possédiez un site internet, une boutique
                            e-commerce ou que vous travailliez le référencement
                            de vos clients, les bons mots-clés sont essentiels
                            pour construire une stratégie SEO pertinente.
                        </p>

                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {tools.map((tool, index) => (
                            <div
                                key={index}
                                className="rounded-2xl border border-gray-100 bg-gray-50 p-7 transition hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-xl"
                            >
                                <div className="mb-5 text-4xl">
                                    {tool.icon}
                                </div>

                                <h3 className="text-xl font-bold">
                                    {tool.title}
                                </h3>

                                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                                    {tool.description}
                                </p>
                            </div>
                        ))}

                    </div>

                    <div className="mt-12 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-center text-white md:p-12">

                        <h3 className="text-2xl font-extrabold md:text-3xl">
                            Commencez votre analyse SEO gratuitement
                        </h3>

                        <p className="mx-auto mt-4 max-w-2xl text-indigo-100">
                            Testez Referencia SEO et découvrez les possibilités
                            de nos outils avant de choisir votre formule.
                        </p>

                        <Link
                            to={`/${lang}/free-analyzer`}
                            className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 transition hover:scale-105"
                        >
                            🚀 Analyser mes mots-clés
                        </Link>

                    </div>

                </div>
            </section>

            {/* NICHE E-COMMERCE */}
            <section className="bg-gray-50 px-6 py-24">

                <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

                    <div>

                        <span className="rounded-full bg-purple-100 px-5 py-2 text-sm font-bold text-purple-700">
                            🛍️ E-commerce et entrepreneuriat
                        </span>

                        <h2 className="mt-7 text-3xl font-extrabold leading-tight md:text-4xl">
                            Trouvez des idées de niches et des opportunités de marché
                        </h2>

                        <p className="mt-6 text-lg leading-relaxed text-gray-600">
                            Vous souhaitez lancer une boutique en ligne,
                            développer une activité de dropshipping ou trouver
                            de nouvelles idées de produits ?
                        </p>

                        <p className="mt-4 leading-relaxed text-gray-600">
                            L'analyse des mots-clés permet de mieux comprendre
                            les recherches des internautes, d'explorer les
                            thématiques recherchées et de préparer une stratégie
                            de contenu adaptée à votre marché.
                        </p>

                        <ul className="mt-7 space-y-4 text-gray-700">
                            <li>✓ Explorez des idées de niches commerciales.</li>
                            <li>✓ Identifiez des expressions recherchées.</li>
                            <li>✓ Étudiez les opportunités de référencement.</li>
                            <li>✓ Préparez vos titres et méta-descriptions SEO.</li>
                        </ul>

                        <Link
                            to={`/${lang}/free-analyzer`}
                            className="mt-9 inline-flex rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-lg transition hover:bg-indigo-700"
                        >
                            Découvrir l'analyseur SEO →
                        </Link>

                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-xl md:p-10">

                        <div className="mb-7 flex items-center justify-between">
                            <span className="font-bold text-gray-900">
                                Recherche SEO
                            </span>
                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                Opportunités
                            </span>
                        </div>

                        <div className="space-y-5">

                            <div className="rounded-xl bg-indigo-50 p-5">
                                <p className="text-sm text-gray-500">
                                    Exemple de recherche
                                </p>
                                <p className="mt-2 text-xl font-bold text-indigo-700">
                                    Accessoires pour animaux
                                </p>
                            </div>

                            <div className="space-y-3">
                                {[
                                    "Accessoires pour chiens",
                                    "Jouets pour chats",
                                    "Couchage pour animaux",
                                    "Accessoires de promenade"
                                ].map((keyword, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between rounded-xl border border-gray-100 p-4"
                                    >
                                        <span className="font-medium text-gray-700">
                                            {keyword}
                                        </span>
                                        <span className="text-indigo-600">
                                            →
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <p className="text-xs leading-relaxed text-gray-400">
                                Exemples illustratifs de thématiques de recherche.
                                Les volumes et les niveaux de concurrence doivent
                                être vérifiés avec les outils d'analyse.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* ANNUAIRE PROFESSIONNEL */}
            <section className="px-6 py-24">

                <div className="mx-auto max-w-6xl">

                    <div className="mx-auto mb-16 max-w-3xl text-center">

                        <span className="rounded-full bg-purple-100 px-5 py-2 text-sm font-bold text-purple-700">
                            🏢 Annuaire professionnel
                        </span>

                        <h2 className="mt-6 text-3xl font-extrabold md:text-4xl">
                            Faites découvrir votre entreprise et vos services
                        </h2>

                        <p className="mt-6 text-lg leading-relaxed text-gray-600">
                            Vous êtes artisan, commerçant, indépendant ou
                            dirigeant d'entreprise ? Présentez votre activité
                            dans l'annuaire professionnel Referencia SEO.
                        </p>

                    </div>

                    <div className="grid gap-7 md:grid-cols-3">

                        {businessBenefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="mb-5 text-4xl">
                                    {benefit.icon}
                                </div>

                                <h3 className="text-xl font-bold">
                                    {benefit.title}
                                </h3>

                                <p className="mt-4 leading-relaxed text-gray-600">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}

                    </div>

                    <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">

                        <Link
                            to={`/${lang}/annuaire`}
                            className="rounded-xl border-2 border-indigo-600 px-8 py-4 text-center font-bold text-indigo-700 transition hover:bg-indigo-50"
                        >
                            🔎 Explorer l'annuaire
                        </Link>

                        <Link
                            to={`/${lang}/referencer-mon-entreprise`}
                            className="rounded-xl bg-indigo-600 px-8 py-4 text-center font-bold text-white shadow-lg transition hover:bg-indigo-700"
                        >
                            🚀 Référencer mon entreprise
                        </Link>

                    </div>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        La publication d'une fiche professionnelle est un
                        service payant. Une inscription ne garantit pas
                        une position particulière dans Google.
                    </p>

                </div>
            </section>

            {/* COMMENT COMMENCER */}
            <section className="bg-indigo-50 px-6 py-20">

                <div className="mx-auto max-w-5xl text-center">

                    <h2 className="text-3xl font-extrabold md:text-4xl">
                        Commencez gratuitement avec Referencia SEO
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
                        Découvrez les outils SEO, créez votre compte et
                        développez progressivement votre présence en ligne.
                    </p>

                    <div className="mt-12 grid gap-6 text-left md:grid-cols-3">

                        {[
                            {
                                number: "01",
                                title: "Découvrez les outils",
                                description: "Testez les fonctionnalités SEO et vos premières analyses gratuites."
                            },
                            {
                                number: "02",
                                title: "Créez votre compte",
                                description: "Accédez à votre espace personnel et retrouvez vos outils."
                            },
                            {
                                number: "03",
                                title: "Développez votre activité",
                                description: "Choisissez les services et fonctionnalités adaptés à vos besoins."
                            }
                        ].map((step, index) => (
                            <div
                                key={index}
                                className="rounded-2xl bg-white p-7 shadow-sm"
                            >
                                <span className="text-3xl font-extrabold text-indigo-600">
                                    {step.number}
                                </span>

                                <h3 className="mt-5 text-xl font-bold">
                                    {step.title}
                                </h3>

                                <p className="mt-3 leading-relaxed text-gray-600">
                                    {step.description}
                                </p>
                            </div>
                        ))}

                    </div>

                    <Link
                        to={`/${lang}/free-analyzer`}
                        className="mt-12 inline-flex rounded-xl bg-indigo-600 px-9 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-indigo-700"
                    >
                        🎁 Découvrir Referencia SEO
                    </Link>

                </div>
            </section>

            {/* CTA FINAL */}
            <section className="bg-gray-950 px-6 py-24 text-center text-white">

                <div className="mx-auto max-w-4xl">

                    <h2 className="text-3xl font-extrabold leading-tight md:text-5xl">
                        Votre visibilité commence ici.
                    </h2>

                    <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-gray-300">
                        Que vous souhaitiez améliorer votre référencement,
                        développer une boutique e-commerce ou faire connaître
                        votre entreprise, Referencia SEO vous accompagne.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

                        <Link
                            to={`/${lang}/free-analyzer`}
                            className="rounded-xl bg-indigo-600 px-8 py-4 font-bold text-white transition hover:bg-indigo-500"
                        >
                            🔎 Tester les outils SEO
                        </Link>

                        <Link
                            to={`/${lang}/referencer-mon-entreprise`}
                            className="rounded-xl bg-white px-8 py-4 font-bold text-gray-900 transition hover:bg-gray-200"
                        >
                            🏢 Présenter mon entreprise
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}
