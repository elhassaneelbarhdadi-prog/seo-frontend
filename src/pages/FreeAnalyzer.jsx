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
                    "Vous avez atteint la limite de 5 analyses gratuites. Créez un compte pour accéder à votre espace personnel et continuer."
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
                        🔎 Outils SEO et recherche de niches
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
                        Trouvez des opportunités SEO
                        <br />
                        avec Referencia SEO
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
                        Vous avez un site internet, une boutique en ligne ou un projet e-commerce ? Analysez des mots-clés, explorez des idées de niches et repérez des opportunités pour développer votre visibilité sur Google. Commencez simplement, même sans être un expert du référencement.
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
                                    ?.scrollIntoView({ behavior: "smooth" })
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
                            🔎 Découvrir l'analyseur SEO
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
                            Créer mon compte gratuitement
                        </button>
                    </div>

                    <p className="mt-6 text-indigo-200">
                        5 analyses gratuites pour découvrir les opportunités SEO
                    </p>

                </div>
            </section>

            {/* AVANTAGES */}
            <section className="max-w-6xl mx-auto px-6 -mt-12">

                <div className="grid md:grid-cols-3 gap-6">

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">🔎</div>

                        <h3 className="text-2xl font-black">
                            Analyse de mots-clés
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Explorez les recherches des internautes et identifiez les mots-clés liés à votre produit.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">📦</div>

                        <h3 className="text-2xl font-black">
                            Recherche de niches
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Trouvez des idées de produits et explorez des thématiques pour votre boutique en ligne.
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                        <div className="text-5xl mb-3">📈</div>

                        <h3 className="text-2xl font-black">
                            Opportunités SEO
                        </h3>

                        <p className="text-gray-500 mt-2">
                            Consultez les données disponibles pour mieux orienter votre stratégie de référencement.
                        </p>
                    </div>

                </div>

            </section>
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
                            🔎 Découvrir l'analyseur SEO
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
                            Créer mon compte gratuitement
                        </button>
                    </div >

        <p className="mt-6 text-indigo-200">
            5 analyses gratuites pour découvrir les opportunités SEO
        </p>

                </div >
            </section >

        {/* AVANTAGES */ }
        < section className = "max-w-6xl mx-auto px-6 -mt-12" >

            <div className="grid md:grid-cols-3 gap-6">

                <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                    <div className="text-5xl mb-3">🔎</div>

                    <h3 className="text-2xl font-black">
                        Analyse de mots-clés
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Explorez les recherches des internautes et identifiez les mots-clés liés à votre produit.
                    </p>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                    <div className="text-5xl mb-3">📊</div>

                    <h3 className="text-2xl font-black">
                        Recherche de niches
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Trouvez des idées de produits et explorez des thématiques pour votre boutique en ligne.
                    </p>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
                    <div className="text-5xl mb-3">🎁</div>

                    <h3 className="text-2xl font-black">
                        Opportunités SEO
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Consultez les données disponibles pour mieux orienter votre stratégie de référencement.
                    </p>
                </div>

            </div>

            </section >

        {/* ANALYSEUR */ }
        < section
    id = "analyzer"
    className = "py-16 px-6 scroll-mt-10"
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
                Vous cherchez une niche porteuse pour votre produit ?
            </h2>

            <p className="text-center text-gray-500 mb-8">
                Découvrez des idées de niches, explorez les mots-clés recherchés
                par les internautes et identifiez des opportunités pour votre
                boutique en ligne ou votre projet e-commerce.
                Saisissez un produit ou une idée pour commencer votre recherche.
            </p>

            <form onSubmit={handleAnalyze}>

                <div className="flex flex-col md:flex-row gap-4 mb-6">

                    <label
                        htmlFor="keyword-input"
                        className="sr-only"
                    >
                        Produit, idée de niche ou mot-clé à analyser
                    </label>

                    <input
                        id="keyword-input"
                        type="text"
                        value={keyword}
                        onChange={(e) =>
                            setKeyword(e.target.value)
                        }
                        placeholder="Ex. : gourde isotherme"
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
