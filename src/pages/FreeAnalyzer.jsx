
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { analyzeKeywordFree } from "../services/api";

const FREE_LIMIT = 5;

// Récupération sécurisée du compteur
function getInitialUsedCount() {
    try {
        const saved = Number(
            localStorage.getItem("free_search_count") || 0
        );

        if (!Number.isFinite(saved)) return 0;

        return Math.min(FREE_LIMIT, Math.max(0, saved));
    } catch {
        return 0;
    }
}

export default function FreeAnalyzer() {
    const navigate = useNavigate();
    const { lang = "fr" } = useParams();

    const [keyword, setKeyword] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Compteur réactif : mise à jour immédiate de l'interface
    const [used, setUsed] = useState(getInitialUsedCount);

    const remaining = Math.max(0, FREE_LIMIT - used);
    const limitReached = used >= FREE_LIMIT;

    // Enregistrement du compteur
    const updateUsedCount = (count) => {
        const safeCount = Math.min(
            FREE_LIMIT,
            Math.max(0, count)
        );

        try {
            localStorage.setItem(
                "free_search_count",
                String(safeCount)
            );
        } catch (storageError) {
            console.error(
                "Erreur sauvegarde compteur :",
                storageError
            );
        }

        setUsed(safeCount);
    };

    // ANALYSE DU MOT-CLÉ
    const handleAnalyze = async (event) => {
        event?.preventDefault();

        const cleanKeyword = keyword.trim();

        if (loading) return;

        if (!cleanKeyword) {
            setError("Veuillez saisir un mot-clé à analyser.");
            return;
        }

        if (limitReached) {
            setError(
                "Vous avez utilisé vos 5 analyses gratuites. Créez un compte gratuit pour continuer."
            );
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const data = await analyzeKeywordFree(cleanKeyword);

            setResult(data);

            // Incrémentation immédiate après une analyse réussie
            updateUsedCount(used + 1);

        } catch (err) {
            console.error("FREE ANALYZE ERROR:", err);

            if (
                err?.message === "FREE_LIMIT_REACHED" ||
                err?.data?.error === "FREE_LIMIT_REACHED" ||
                err?.status === 429
            ) {
                updateUsedCount(FREE_LIMIT);

                setError(
                    "Vous avez atteint la limite de 5 analyses gratuites. Créez un compte pour débloquer votre dashboard et continuer."
                );
            } else {
                setError(
                    err?.message ||
                    "Une erreur est survenue pendant l'analyse. Veuillez réessayer."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* HERO */}
            <section
                className="
                    bg-gradient-to-r
                    from-indigo-600
                    via-blue-600
                    to-purple-600
                    text-white
                    py-24
                    px-6
                "
            >
                <div className="max-w-6xl mx-auto text-center">

                    <div
                        className="
                            inline-flex
                            items-center
                            bg-white/20
                            backdrop-blur
                            px-5
                            py-2
                            rounded-full
                            mb-6
                            font-semibold
                        "
                    >
                        ✨ 5 analyses SEO gratuites sans inscription
                    </div>

                    <h1
                        className="
                            text-4xl
                            md:text-6xl
                            font-black
                            mb-6
                            leading-tight
                        "
                    >
                        Analyse de mots-clés gratuite :
                        <br />
                        découvrez leur potentiel SEO
                    </h1>

                    <p
                        className="
                            text-xl
                            text-indigo-100
                            max-w-3xl
                            mx-auto
                            mb-10
                        "
                    >
                        Analysez gratuitement vos mots-clés,
                        découvrez leur volume de recherche,
                        étudiez la concurrence et identifiez
                        des opportunités pour améliorer votre
                        référencement sur Google.
                    </p>

                    <div
                        className="
                            flex
                            flex-col
                            md:flex-row
                            justify-center
                            gap-4
                        "
                    >
                        <button
                            type="button"
                            onClick={() =>
                                document
                                    .getElementById("analyzer")
                                    ?.scrollIntoView({
                                        behavior: "smooth"
                                    })
                            }
                            className="
                                bg-white
                                text-indigo-600
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                                text-lg
                                hover:scale-105
                                transition
                            "
                        >
                            🚀 Analyser gratuitement
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/register`)
                            }
                            className="
                                border-2
                                border-white
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                                text-lg
                                hover:bg-white
                                hover:text-indigo-600
                                transition
                            "
                        >
                            Créer un compte
                        </button>
                    </div>

                    <p className="mt-6 text-indigo-200">
                        🎁 5 analyses SEO gratuites pour commencer
                    </p>

                </div>
            </section>

            {/* AVANTAGES */}
            <section className="max-w-6xl mx-auto px-6 -mt-12">

                <div className="grid md:grid-cols-3 gap-6">

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">🔎</div>

                        <h3 className="text-2xl font-black">
                            Analyse SEO
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Étudiez vos mots-clés et leur potentiel
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">📊</div>

                        <h3 className="text-2xl font-black">
                            Indicateurs SEO
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Consultez les données disponibles sur vos recherches
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">🎁</div>

                        <h3 className="text-2xl font-black">
                            5 analyses gratuites
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Commencez sans inscription
                        </p>
                    </div>

                </div>

            </section>

            {/* ANALYSEUR */}
            <section
                id="analyzer"
                className="py-16 px-6 scroll-mt-10"
            >
                <div
                    className="
                        max-w-4xl
                        mx-auto
                        bg-white
                        rounded-3xl
                        shadow-xl
                        p-6
                        md:p-8
                    "
                >

                    <h2 className="text-3xl font-black text-center mb-3">
                        🔍 Analysez gratuitement votre mot-clé
                    </h2>

                    <p className="text-center text-gray-500 mb-8">
                        Saisissez un mot-clé et découvrez les
                        indicateurs SEO disponibles pour votre recherche.
                    </p>

                    <form onSubmit={handleAnalyze}>

                        <div className="flex flex-col md:flex-row gap-4 mb-6">

                            <label
                                htmlFor="keyword-input"
                                className="sr-only"
                            >
                                Mot-clé à analyser
                            </label>

                            <input
                                id="keyword-input"
                                type="text"
                                value={keyword}
                                onChange={(e) =>
                                    setKeyword(e.target.value)
                                }
                                placeholder="Ex : plombier Paris"
                                maxLength={150}
                                disabled={loading}
                                className="
                                    flex-1
                                    border-2
                                    border-gray-200
                                    rounded-2xl
                                    px-5
                                    py-4
                                    text-lg
                                    focus:outline-none
                                    focus:border-indigo-500
                                    disabled:bg-gray-100
                                "
                            />

                            <button
                                type="submit"
                                disabled={loading || limitReached}
                                className="
                                    bg-indigo-600
                                    hover:bg-indigo-700
                                    text-white
                                    px-8
                                    py-4
                                    rounded-2xl
                                    font-bold
                                    transition
                                    disabled:opacity-50
                                    disabled:cursor-not-allowed
                                "
                            >
                                {loading
                                    ? "⏳ Analyse..."
                                    : limitReached
                                        ? "🔒 Limite atteinte"
                                        : "🚀 Analyser"
                                }
                            </button>

                        </div>

                    </form>

                    {/* COMPTEUR */}
                    <div className="mb-6">

                        <div className="flex justify-between text-sm mb-2">
                            <span>Analyses gratuites</span>

                            <span className="font-bold">
                                {used}/{FREE_LIMIT}
                            </span>
                        </div>

                        <div
                            className="h-3 bg-gray-200 rounded-full overflow-hidden"
                            role="progressbar"
                            aria-valuenow={used}
                            aria-valuemin={0}
                            aria-valuemax={FREE_LIMIT}
                            aria-label="Analyses gratuites utilisées"
                        >
                            <div
                                className="
                                    h-full
                                    bg-indigo-600
                                    transition-all
                                "
                                style={{
                                    width: `${(used / FREE_LIMIT) * 100}%`
                                }}
                            />
                        </div>

                        <p className="text-sm text-gray-500 mt-3">
                            {remaining > 0
                                ? `Il vous reste ${remaining} analyse(s) gratuite(s).`
                                : "Vos 5 analyses gratuites ont été utilisées."
                            }
                        </p>

                    </div>

                    {/* ERREUR */}
                    {error && (
                        <div
                            role="alert"
                            className="
                                bg-red-50
                                border
                                border-red-200
                                text-red-600
                                p-4
                                rounded-2xl
                                mb-4
                            "
                        >
                            {error}
                        </div>
                    )}

                    {/* LIMITE ATTEINTE */}
                    {limitReached && (
                        <div
                            className="
                                bg-indigo-50
                                border
                                border-indigo-200
                                rounded-2xl
                                p-5
                                flex
                                flex-col
                                md:flex-row
                                items-start
                                md:items-center
                                justify-between
                                gap-4
                            "
                        >

                            <div>
                                <h3 className="font-bold text-indigo-700 mb-1">
                                    Débloquez votre dashboard
                                </h3>

                                <p className="text-sm text-indigo-600">
                                    Créez un compte gratuit pour accéder
                                    au dashboard, conserver votre historique
                                    et découvrir les fonctionnalités de l'application.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(`/${lang}/register`)
                                }
                                className="
                                    bg-indigo-600
                                    hover:bg-indigo-700
                                    text-white
                                    px-6
                                    py-3
                                    rounded-xl
                                    font-bold
                                    whitespace-nowrap
                                "
                            >
                                Créer mon compte gratuit
                            </button>

                        </div>
                    )}

                </div>
            </section>

            {/* RÉSULTATS */}
            {result && (
                <section className="px-6 pb-16">

                    <div className="max-w-6xl mx-auto">

                        <div className="text-center mb-10">

                            <h2 className="text-4xl font-black mb-4">
                                🎯 Résultat de votre analyse
                            </h2>

                            <p className="text-gray-500">
                                Voici les données SEO de votre mot-clé.
                            </p>

                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">🎯</div>

                                <h3 className="text-gray-500 mb-2">
                                    Score SEO
                                </h3>

                                <div className="text-5xl font-black text-indigo-600">
                                    {result.scoreFinal ?? result.score ?? 0}
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">📊</div>

                                <h3 className="text-gray-500 mb-2">
                                    Volume
                                </h3>

                                <div className="text-5xl font-black text-green-600">
                                    {result.volume ?? 0}
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">💰</div>

                                <h3 className="text-gray-500 mb-2">
                                    CPC
                                </h3>

                                <div className="text-5xl font-black text-amber-600">
                                    {result.cpc ?? 0}
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                                <div className="text-5xl mb-4">⚔️</div>

                                <h3 className="text-gray-500 mb-2">
                                    Difficulté
                                </h3>

                                <div className="text-5xl font-black text-red-600">
                                    {result.competition ?? result.difficulty ?? 0}
                                </div>
                            </div>

                        </div>

                    </div>

                </section>
            )}

            {/* CONTENU SEO : EXPLICATION DE L'ANALYSE */}
            <section className="py-20 px-6 bg-white">

                <div className="max-w-5xl mx-auto">

                    <div className="text-center mb-12">

                        <span
                            className="
                                inline-block
                                bg-indigo-100
                                text-indigo-700
                                px-4
                                py-2
                                rounded-full
                                text-sm
                                font-semibold
                                mb-5
                            "
                        >
                            Guide SEO gratuit
                        </span>

                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
                            Pourquoi analyser les mots-clés de votre site ?
                        </h2>

                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            Une bonne stratégie de référencement naturel
                            commence par le choix des bons mots-clés.
                            Comprendre les recherches des internautes permet
                            de créer des contenus mieux adaptés à leurs besoins.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-10">

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                🔎 Trouver les bons mots-clés
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                L'analyse de mots-clés aide à identifier
                                les expressions utilisées par les internautes
                                lorsqu'ils recherchent un produit, un service
                                ou une information. Ces expressions peuvent
                                ensuite guider la création de vos pages et
                                de vos contenus.
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                📊 Comprendre le volume de recherche
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Le volume de recherche donne une indication
                                sur la fréquence à laquelle un mot-clé est
                                recherché. Il aide à comparer différentes
                                expressions et à identifier des sujets
                                intéressants pour votre activité.
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                ⚔️ Étudier la concurrence
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Examiner la concurrence permet de mieux
                                comprendre les difficultés potentielles
                                pour se positionner sur une expression.
                                Vous pouvez ainsi rechercher des mots-clés
                                plus adaptés à votre stratégie.
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-3xl p-8">

                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                🚀 Développer votre visibilité Google
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                En sélectionnant des expressions pertinentes
                                et en créant des contenus utiles, vous pouvez
                                améliorer la cohérence de votre site et
                                développer progressivement sa visibilité
                                dans les résultats de recherche.
                            </p>

                        </div>

                    </div>

                    <div className="text-center mt-12">

                        <button
                            type="button"
                            onClick={() =>
                                document
                                    .getElementById("analyzer")
                                    ?.scrollIntoView({
                                        behavior: "smooth"
                                    })
                            }
                            className="
                                bg-indigo-600
                                hover:bg-indigo-700
                                text-white
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                                transition
                            "
                        >
                            Analyser mes mots-clés gratuitement
                        </button>

                    </div>

                </div>

            </section>

            {/* FAQ SEO */}
            <section className="py-20 px-6 bg-gray-50">

                <div className="max-w-4xl mx-auto">

                    <div className="text-center mb-12">

                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                            Questions fréquentes sur l'analyse de mots-clés
                        </h2>

                        <p className="text-gray-600 text-lg">
                            Retrouvez les réponses aux questions courantes
                            sur les outils d'analyse SEO et le choix des mots-clés.
                        </p>

                    </div>

                    <div className="space-y-5">

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Comment analyser gratuitement des mots-clés ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Avec ReferenciaSEO, saisissez simplement
                                une expression dans l'analyseur et lancez
                                votre recherche. Vous disposez de cinq
                                analyses gratuites sans inscription pour
                                commencer à découvrir les indicateurs SEO
                                disponibles.
                            </p>

                        </article>

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Comment connaître le volume de recherche d'un mot-clé ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Un outil d'analyse de mots-clés peut fournir
                                une estimation du volume de recherche.
                                Cette donnée permet de comparer les expressions
                                et d'orienter le choix des mots-clés à travailler.
                            </p>

                        </article>

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Comment choisir les bons mots-clés pour son site ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Choisissez des expressions en rapport avec
                                votre activité, les besoins de vos visiteurs
                                et le contenu de vos pages. Prenez également
                                en compte le volume de recherche et le niveau
                                de concurrence lorsque ces données sont disponibles.
                            </p>

                        </article>

                        <article className="bg-white rounded-2xl p-6 shadow-sm">

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                Combien d'analyses gratuites propose ReferenciaSEO ?
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                ReferenciaSEO propose cinq analyses SEO gratuites
                                sans inscription. Après avoir utilisé ces essais,
                                vous pouvez créer un compte pour découvrir
                                les fonctionnalités de votre espace personnel.
                            </p>

                        </article>

                    </div>

                </div>

            </section>

            {/* VERSION PRO */}
            <section className="py-20 px-6 bg-white">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-14">

                        <h2 className="text-4xl md:text-5xl font-black mb-4">
                            🚀 Passez à la version PRO
                        </h2>

                        <p className="text-gray-500 text-lg">
                            Débloquez toutes les fonctionnalités SEO avancées.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="border rounded-3xl p-8">

                            <h3 className="text-3xl font-black mb-6">
                                Gratuit
                            </h3>

                            <ul className="space-y-4 text-gray-600">
                                <li>✅ 5 analyses SEO sans compte</li>
                                <li>✅ Analyse de base</li>
                                <li>✅ Création d’un compte gratuit ensuite</li>
                                <li>❌ Annuaire SEO</li>
                                <li>❌ Fonctions premium</li>
                            </ul>

                        </div>

                        <div
                            className="
                                bg-gradient-to-r
                                from-indigo-600
                                to-purple-600
                                text-white
                                rounded-3xl
                                p-8
                            "
                        >

                            <h3 className="text-3xl font-black mb-6">
                                PRO
                            </h3>

                            <ul className="space-y-4">
                                <li>✅ Analyses illimitées</li>
                                <li>✅ Historique complet</li>
                                <li>✅ Dashboard SEO</li>
                                <li>✅ Annuaire SEO</li>
                                <li>✅ IA SEO avancée</li>
                            </ul>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(`/${lang}/register`)
                                }
                                className="
                                    mt-8
                                    bg-white
                                    text-indigo-600
                                    px-8
                                    py-4
                                    rounded-2xl
                                    font-bold
                                "
                            >
                                Créer mon compte
                            </button>

                        </div>

                    </div>

                </div>

            </section>

            {/* CTA FINAL */}
            <section
                className="
                    py-24
                    px-6
                    bg-gradient-to-r
                    from-indigo-600
                    via-blue-600
                    to-purple-600
                    text-white
                "
            >

                <div className="max-w-5xl mx-auto text-center">

                    <h2 className="text-4xl md:text-5xl font-black mb-6">
                        Prêt à développer votre visibilité sur Google ?
                    </h2>

                    <p className="text-xl mb-10 text-indigo-100">
                        Testez gratuitement notre analyseur SEO,
                        puis créez votre compte pour aller plus loin.
                    </p>

                    <div
                        className="
                            flex
                            flex-col
                            md:flex-row
                            justify-center
                            gap-4
                        "
                    >

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/register`)
                            }
                            className="
                                bg-white
                                text-indigo-600
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                            "
                        >
                            🚀 Créer un compte
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/${lang}/login`)
                            }
                            className="
                                border-2
                                border-white
                                px-8
                                py-4
                                rounded-2xl
                                font-bold
                            "
                        >
                            🔑 Connexion
                        </button>

                    </div>

                </div>

            </section>

        </div>
    );
}
