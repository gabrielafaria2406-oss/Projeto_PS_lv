
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
    ArrowUpRight,
    Fingerprint,
    Brain,
    MessagesSquare,
    GraduationCap,
    Sparkles,
    ChevronDown,
    Search,
    BookOpen,
    LoaderCircle,
    RefreshCw
} from "lucide-react";

import {
    PageHead,
    Eyebrow,
    btnClass
} from "@/components/chroma/ui";

import {
    STYLES,
    STYLE_ORDER
} from "@/lib/chroma";

import {
    useUser,
    getToken,
    clearSession
} from "@/lib/session";

import { API_URL } from "@/lib/api";

// ============================================
// CATEGORIAS E SECÇÕES
// ============================================

const CATEGORIES = [
    {
        id: "identidade",
        name: "Identidade",
        icon: Fingerprint,
        color: "#EF393E",
        sections: [
            "Sobre Ti",
            "Frase que Te Define",
            "Pontos Fortes",
            "Pontos a Melhorar",
            "Potencial Escondido",
            "Curiosidade Sobre Ti"
        ]
    },
    {
        id: "comportamento",
        name: "Comportamento",
        icon: Brain,
        color: "#F8DD3F",
        sections: [
            "O Que Te Motiva",
            "O Que Te Desmotiva",
            "Como Tomas Decisões",
            "Maior Medo",
            "Como Lidas com a Pressão",
            "Ambiente Ideal"
        ]
    },
    {
        id: "relacoes",
        name: "Comunicação e relações",
        icon: MessagesSquare,
        color: "#5AC846",
        sections: [
            "Estilo de Comunicação",
            "Nas Amizades e Relações",
            "Cor Complementar",
            "Cor Oposta",
            "Compatibilidade com as Outras Cores",
            "Conselho Personalizado"
        ]
    },
    {
        id: "carreira",
        name: "Carreira e interesses",
        icon: GraduationCap,
        color: "#3F85E5",
        sections: [
            "Carreiras Compatíveis",
            "Áreas de Estudo Compatíveis",
            "Hobbies Compatíveis"
        ]
    },
    {
        id: "cultura",
        name: "Cultura e inspiração",
        icon: Sparkles,
        color: "#9B7DB8",
        sections: [
            "Personalidades Conhecidas",
            "Personagens Ficcionais Parecidas",
            "Filmes e Séries que Podes Gostar",
            "Estilos Musicais Compatíveis"
        ]
    }
];

const TOTAL_SECTIONS = CATEGORIES.reduce(
    (total, category) =>
        total + category.sections.length,
    0
);

// ============================================
// NORMALIZAÇÃO DOS TEXTOS
// ============================================

function normalize(text) {
    return String(text ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

// Compatibilidade com nomes antigos da BD.

const SECTION_ALIASES = {
    "Pontos a Melhorar": [
        "Aspetos a Desenvolver"
    ],
    "Conselho Personalizado": [
        "Recomendações"
    ]
};

// ============================================
// COMPONENTE DE CARTÃO
// ============================================

function ContentCard({
    title,
    content,
    category,
    index,
    expanded,
    onToggle
}) {

    const Icon = category.icon;

    return (
        <article className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition duration-300 hover:-translate-y-0.5">

            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                aria-controls={
                    expanded ? `content-${index}` : undefined
                }
                className="group w-full p-6 text-left md:p-8"
            >

                <div className="flex items-center justify-between">

                    <div
                        className="grid size-11 place-items-center rounded-2xl"
                        style={{
                            background: `${category.color}20`,
                            color: category.color
                        }}
                    >
                        <Icon className="size-5" />
                    </div>

                    <span className="text-xs text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                </div>

                <div className="mt-8 flex items-center justify-between gap-4">

                    <h3 className="font-display text-2xl">
                        {title}
                    </h3>

                    {expanded ? (
                        <ChevronDown className="size-5 shrink-0" />
                    ) : (
                        <ArrowUpRight className="size-5 shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                    )}

                </div>

                <p className="mt-3 text-sm text-muted-foreground">
                    {content
                        ? expanded
                            ? "Fechar conteúdo"
                            : "Explorar conteúdo"
                        : "Conteúdo ainda não disponível"
                    }
                </p>

            </button>

            {expanded && (

                <div
                    id={`content-${index}`}
                    className="border-t border-border/60 px-6 pb-8 pt-6 md:px-8"
                >

                    {content ? (

                        <p className="whitespace-pre-line leading-relaxed text-foreground">
                            {content}
                        </p>

                    ) : (

                        <p className="text-sm leading-relaxed text-muted-foreground">
                            Esta secção ainda não possui conteúdo
                            disponível para o teu perfil.
                        </p>

                    )}

                </div>

            )}

        </article>
    );
}

// ============================================
// PÁGINA DE CONTEÚDOS
// ============================================

function Contents() {

    const user = useUser();

    const [category, setCategory] = useState("todos");
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState(null);

    const [remoteContent, setRemoteContent] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    // ============================================
    // PERFIL DO UTILIZADOR
    // ============================================

    const result = user.quizResult ?? null;

    const profile =
        user.profile ?? result?.profile ?? null;

    const profileId = profile?.id ?? null;

    const hasResult = Boolean(profile);

    const identifiedStyles = [...new Set(
        (
            user.identifiedStyles?.length
                ? user.identifiedStyles
                : result?.identified_styles ?? []
        )
            .map((name) => String(name).toLowerCase())
            .filter((name) => STYLE_ORDER.includes(name))
    )];

    // ============================================
    // CARREGAR CONTEÚDOS ATUALIZADOS DA API
    // ============================================

    useEffect(() => {

        setRemoteContent(null);
        setError("");
        setLoading(false);

        if (!profileId) return;

        const token = getToken();

        if (!token) {
            clearSession();
            return;
        }

        const controller = new AbortController();
        let active = true;

        async function loadContent() {

            setLoading(true);

            try {

                const response = await fetch(
                    `${API_URL}/profiles/${profileId}/content`,
                    {
                        method: "GET",
                        headers: {
                            Accept: "application/json",
                            Authorization: `Bearer ${token}`
                        },
                        signal: controller.signal
                    }
                );

                if (!active || getToken() !== token) {
                    return;
                }

                if (response.status === 401) {
                    clearSession();
                    return;
                }

                // Endpoint ainda em desenvolvimento.
                // Manter os conteúdos recebidos no quiz.

                if (
                    response.status === 404 ||
                    response.status === 501
                ) {
                    setError(
                        "A consulta de conteúdos atualizados ainda não está disponível. Serão apresentados os conteúdos recebidos no quiz."
                    );
                    return;
                }

                if (!response.ok) {
                    throw new Error(
                        "Não foi possível atualizar os conteúdos."
                    );
                }

                const data = await response.json();

                if (!Array.isArray(data.content)) {
                    throw new Error(
                        "O servidor devolveu conteúdos num formato inválido."
                    );
                }

                if (
                    data.profile_id !== undefined &&
                    String(data.profile_id) !== String(profileId)
                ) {
                    throw new Error(
                        "Os conteúdos recebidos não correspondem ao teu perfil."
                    );
                }

                if (
                    active &&
                    getToken() === token
                ) {
                    setRemoteContent({
                        profileId,
                        content: data.content
                    });
                }

            } catch (error) {

                if (
                    active &&
                    error.name !== "AbortError" &&
                    getToken() === token
                ) {
                    setError(
                        error.message ||
                        "Não foi possível comunicar com o servidor."
                    );
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        }

        loadContent();

        return () => {
            active = false;
            controller.abort();
        };

    }, [profileId, reloadKey]);

    // ============================================
    // CONTEÚDOS DISPONÍVEIS
    // ============================================

    const quizContent = Array.isArray(
        result?.profile_content
    )
        ? result.profile_content
        : [];

    const profileContent =
        remoteContent?.profileId === profileId &&
        Array.isArray(remoteContent?.content)
            ? remoteContent.content
            : quizContent;

    function getContent(title) {

        const possibleNames = [
            title,
            ...(SECTION_ALIASES[title] ?? [])
        ].map(normalize);

        const section = profileContent.find(
            (item) =>
                possibleNames.includes(
                    normalize(item.section_name)
                )
        );

        return typeof section?.content === "string"
            ? section.content.trim() || null
            : null;

    }

    // ============================================
    // ORGANIZAR AS 25 SECÇÕES
    // ============================================

    const allSections = CATEGORIES.flatMap(
        (item) =>
            item.sections.map((title) => ({
                title,
                category: item,
                content: getContent(title)
            }))
    ).map((item, index) => ({
        ...item,
        index
    }));

    const availableSections = allSections.filter(
        (item) => Boolean(item.content)
    ).length;

    // ============================================
    // PESQUISA E FILTROS
    // ============================================

    const filteredSections = allSections.filter(
        (item) => {

            const matchesCategory =
                category === "todos" ||
                item.category.id === category;

            const matchesSearch =
                normalize(item.title).includes(
                    normalize(search)
                ) ||
                normalize(item.content).includes(
                    normalize(search)
                );

            return matchesCategory && matchesSearch;

        }
    );

    // ============================================
    // CORES ASSOCIADAS AO PERFIL
    // ============================================

    const profileColors = identifiedStyles.map(
        (key) => STYLES[key].color
    );

    let profileBackground =
        "var(--ink, #291F1F)";

    if (profileColors.length === 1) {

        profileBackground = profileColors[0];

    } else if (profileColors.length > 1) {

        profileBackground =
            `linear-gradient(90deg, ${profileColors.join(", ")})`;

    }

    // ============================================
    // UTILIZADOR SEM RESULTADO
    // ============================================

    if (!hasResult) {

        return (

            <div>

                <PageHead
                    eyebrow="Biblioteca personalizada"
                    title="Conhece-te melhor."
                    text="Descobre características, interesses e possibilidades associados ao teu perfil de comunicação."
                />

                <div className="mx-auto max-w-2xl rounded-3xl bg-card p-8 text-center shadow-soft md:p-14">

                    <BookOpen className="mx-auto size-12 text-muted-foreground" />

                    <h2 className="mt-6 font-display text-3xl">
                        A tua biblioteca começa contigo.
                    </h2>

                    <p className="mx-auto mt-4 max-w-md text-muted-foreground">
                        Realiza o quiz de comunicação para
                        descobrires o teu perfil e desbloqueares
                        conteúdos personalizados sobre ti.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">

                        <Link
                            to="/quiz"
                            className={btnClass("dark")}
                        >
                            Descobrir o meu perfil
                        </Link>

                        <Link
                            to="/meu-estilo"
                            className={btnClass("ghost")}
                        >
                            Explorar os estilos
                        </Link>

                    </div>

                </div>

            </div>

        );
    }

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div>

            <PageHead
                eyebrow="Biblioteca personalizada"
                title="Conhece-te melhor."
                text="Explora as características, os interesses e as possibilidades associados ao teu perfil de comunicação."
            />

            {/* CARTÃO DO PERFIL */}

            <section className="relative mb-10 overflow-hidden rounded-3xl bg-card p-8 shadow-soft md:p-10">

                <div
                    className="absolute inset-x-0 top-0 h-1.5"
                    style={{
                        background: profileBackground
                    }}
                />

                <Eyebrow>
                    O teu perfil
                </Eyebrow>

                <h2 className="mt-3 font-display text-4xl">
                    {profile.name}
                </h2>

                <div className="mt-4 flex flex-wrap gap-3">

                    {identifiedStyles.map((key) => (

                        <span
                            key={key}
                            className="flex items-center gap-2 text-sm"
                        >

                            <span
                                className="size-3 rounded-full"
                                style={{
                                    background: STYLES[key].color
                                }}
                            />

                            {STYLES[key].name}

                        </span>

                    ))}

                </div>

                <p className="mt-6 text-sm text-muted-foreground">
                    {availableSections} de {TOTAL_SECTIONS} secções disponíveis
                </p>

                <div className="mt-3 h-1.5 max-w-sm rounded-full bg-muted">

                    <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                            background: profileBackground,
                            width: `${
                                (availableSections / TOTAL_SECTIONS) * 100
                            }%`
                        }}
                    />

                </div>

                <Link
                    to="/resultados"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                >
                    Consultar o meu resultado
                    <ArrowUpRight className="size-4" />
                </Link>

            </section>

            {/* ESTADO DE CARREGAMENTO */}

            {loading && (

                <div
                    role="status"
                    className="mb-6 flex items-center gap-3 rounded-2xl bg-card p-4 text-sm text-muted-foreground"
                >

                    <LoaderCircle className="size-5 animate-spin" />

                    A atualizar os teus conteúdos…

                </div>

            )}

            {/* ERROS DE COMUNICAÇÃO */}

            {error && (

                <div
                    role="alert"
                    className="mb-6 rounded-2xl border border-border/70 bg-card p-5"
                >

                    <p className="text-sm text-muted-foreground">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            setReloadKey((previous) => previous + 1)
                        }
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold hover:underline"
                    >

                        <RefreshCw className="size-4" />

                        Tentar novamente

                    </button>

                </div>

            )}

            {/* BARRA DE PESQUISA */}

            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-border/70 bg-card px-5 py-3">

                <Search className="size-5 shrink-0 text-muted-foreground" />

                <input
                    type="search"
                    aria-label="Pesquisar conteúdos"
                    placeholder="Pesquisar conteúdos..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setExpanded(null);
                    }}
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />

            </div>

            {/* FILTROS POR CATEGORIA */}

            <div className="mb-10 flex flex-wrap gap-2">

                <button
                    type="button"
                    aria-pressed={category === "todos"}
                    onClick={() => {
                        setCategory("todos");
                        setExpanded(null);
                    }}
                    className={`rounded-full px-4 py-2 text-sm transition ${
                        category === "todos"
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-accent"
                    }`}
                >
                    Todos
                </button>

                {CATEGORIES.map((item) => (

                    <button
                        key={item.id}
                        type="button"
                        aria-pressed={category === item.id}
                        onClick={() => {
                            setCategory(item.id);
                            setExpanded(null);
                        }}
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                            category === item.id
                                ? "bg-primary text-primary-foreground"
                                : "hover:bg-accent"
                        }`}
                    >

                        <span
                            className="size-2.5 rounded-full"
                            style={{
                                background: item.color
                            }}
                        />

                        {item.name}

                    </button>

                ))}

            </div>

            {/* CONTEÚDOS ORGANIZADOS POR CATEGORIA */}

            {filteredSections.length > 0 ? (

                <div className="space-y-12">

                    {CATEGORIES.map((item) => {

                        const sections = filteredSections.filter(
                            (section) =>
                                section.category.id === item.id
                        );

                        if (!sections.length) return null;

                        const Icon = item.icon;

                        return (

                            <section key={item.id}>

                                <div className="mb-5 flex items-center gap-3">

                                    <Icon
                                        className="size-5"
                                        style={{
                                            color: item.color
                                        }}
                                    />

                                    <h2 className="font-display text-2xl">
                                        {item.name}
                                    </h2>

                                    <span className="text-sm text-muted-foreground">
                                        ({sections.length})
                                    </span>

                                </div>

                                <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">

                                    {sections.map((section) => (

                                        <ContentCard
                                            key={section.title}
                                            title={section.title}
                                            content={section.content}
                                            category={section.category}
                                            index={section.index}
                                            expanded={
                                                expanded === section.title
                                            }
                                            onToggle={() =>
                                                setExpanded((previous) =>
                                                    previous === section.title
                                                        ? null
                                                        : section.title
                                                )
                                            }
                                        />

                                    ))}

                                </div>

                            </section>

                        );

                    })}

                </div>

            ) : (

                <div className="rounded-3xl bg-card p-10 text-center shadow-soft">

                    <Search className="mx-auto size-8 text-muted-foreground" />

                    <h2 className="mt-4 text-2xl">
                        Nenhum conteúdo encontrado.
                    </h2>

                    <p className="mt-3 text-muted-foreground">
                        Experimenta pesquisar outra palavra
                        ou selecionar uma categoria diferente.
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            setSearch("");
                            setCategory("todos");
                            setExpanded(null);
                        }}
                        className="mt-6 text-sm font-semibold underline"
                    >
                        Limpar filtros
                    </button>

                </div>

            )}

            {/* NOTA INFORMATIVA */}

            <div className="mt-14 border-t border-border/70 pt-6">

                <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">

                    Os conteúdos apresentados destinam-se a incentivar
                    a reflexão e o autoconhecimento. As características,
                    profissões, interesses e preferências sugeridas não
                    definem a tua identidade nem limitam as tuas escolhas.

                    Os perfis de comunicação não constituem uma
                    avaliação psicológica validada. As associações
                    a personalidades conhecidas e personagens ficcionais
                    são meramente ilustrativas.

                </p>

            </div>

        </div>

    );

}

export default Contents;
