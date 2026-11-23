

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Domaine canonique : sans www
const BASE_URL = "https://referenciaseo.com";

const SUPPORTED_LANGS = ["fr", "en", "es", "de"];

const SEO_PAGES = {
    "/fr/free-analyzer": {
        title: "Analyse de mots-clés gratuite | Outil SEO ReferenciaSEO",
        description:
            "Analysez gratuitement vos mots-clés, étudiez leur potentiel et découvrez des opportunités pour améliorer votre référencement sur Google."
    },

    "/fr/annuaire": {
        title: "Annuaire professionnel | Référencez votre entreprise",
        description:
            "Découvrez notre annuaire professionnel et améliorez la visibilité de votre entreprise, commerce ou activité sur Internet."
    },

    "/fr/referencer-mon-entreprise": {
        title: "Référencer son entreprise | Annuaire ReferenciaSEO",
        description:
            "Référencez votre entreprise dans notre annuaire professionnel et développez votre visibilité locale sur Google."
    },

    "/fr/referencement-local": {
        title: "Référencement local | Améliorez votre visibilité Google",
        description:
            "Découvrez comment améliorer le référencement local de votre entreprise et attirer davantage de clients dans votre région."
    },

    "/fr/pricing": {
        title: "Tarifs et abonnements SEO | ReferenciaSEO",
        description:
            "Découvrez les offres ReferenciaSEO et choisissez les outils adaptés à votre stratégie de référencement naturel."
    },

    "/fr/contact": {
        title: "Contact | ReferenciaSEO",
        description:
            "Contactez l'équipe ReferenciaSEO pour toute question concernant nos outils SEO et notre annuaire professionnel."
    }
};

function setMeta(name, content, property = false) {
    const attribute = property ? "property" : "name";

    let element = document.head.querySelector(
        `meta[${attribute}="${name}"]`
    );

    if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
    }

    element.setAttribute("content", content);
}

function setCanonical(url) {
    let canonical = document.head.querySelector(
        'link[rel="canonical"]'
    );

    if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
    }

    canonical.href = url;
}

function getBusinessName(slug) {
    try {
        return decodeURIComponent(slug)
            .replace(/-/g, " ")
            .replace(/\b\w/g, letter => letter.toUpperCase());
    } catch {
        return slug.replace(/-/g, " ");
    }
}

export default function SEOManager() {
    const location = useLocation();

    useEffect(() => {
        const pathname =
            location.pathname.replace(/\/+$/, "") || "/";

        // La page d'accueil est gérée exclusivement par Helmet
        // dans Home.jsx : ne pas modifier ses balises ici.
        const isHomePage = /^\/(fr|en|es|de)$/.test(pathname);

        if (isHomePage) {
            return;
        }

        const lang = pathname.split("/")[1];

        document.documentElement.lang =
            SUPPORTED_LANGS.includes(lang) ? lang : "fr";

        // Pages privées : ne pas indexer
        const isPrivatePage =
            /\/(login|register)(\/|$)/.test(pathname) ||
            /\/dashboard(\/|$)/.test(pathname);

        if (isPrivatePage) {
            document.title = "Espace membre | ReferenciaSEO";

            setMeta(
                "description",
                "Accédez à votre espace personnel ReferenciaSEO."
            );

            setMeta("robots", "noindex, follow");

            return;
        }

        let seo = SEO_PAGES[pathname];

        // Fiches individuelles de l'annuaire
        if (
            !seo &&
            /^\/fr\/annuaire\/[^/]+$/.test(pathname)
        ) {
            const slug = pathname.split("/").pop();
            const businessName = getBusinessName(slug);

            seo = {
                title: `${businessName} | Annuaire professionnel ReferenciaSEO`,
                description:
                    `Découvrez la fiche de ${businessName} dans l'annuaire professionnel ReferenciaSEO.`
            };
        }

        // Métadonnées par défaut
        if (!seo) {
            seo = {
                title: "ReferenciaSEO | Outil SEO et annuaire professionnel",
                description:
                    "Analysez vos mots-clés et développez la visibilité de votre entreprise avec ReferenciaSEO."
            };
        }

        // Titre et description
        document.title = seo.title;

        setMeta("description", seo.description);

        // Indexation des pages publiques
        setMeta("robots", "index, follow");

        // Open Graph
        setMeta("og:title", seo.title, true);
        setMeta("og:description", seo.description, true);
        setMeta("og:type", "website", true);
        setMeta("og:site_name", "ReferenciaSEO", true);

        // URL canonique
        const canonicalUrl = `${BASE_URL}${pathname}`;

        setMeta("og:url", canonicalUrl, true);
        setCanonical(canonicalUrl);

    }, [location.pathname]);

    return null;
}
