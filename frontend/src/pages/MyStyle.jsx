
import { Link } from "@tanstack/react-router";
import { useState } from "react";

import {
    Eyebrow,
    PageHead,
    btnClass
} from "@/components/chroma/ui";

import {
    STYLES,
    STYLE_ORDER,
    ZERO_SCORES
} from "@/lib/chroma";

import { useUser } from "@/lib/session";

function MyStyle() {

    const user = useUser();

    const [selected, setSel] = useState("profile");

    // ============================================
    // DADOS RECEBIDOS DO BACKEND
    // ============================================

    const scores = {
        ...ZERO_SCORES,
        ...user.scores
    };

    const result = user.quizResult ?? null;

    const profile =
        user.profile ?? result?.profile ?? null;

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

    const profileContent = Array.isArray(
        result?.profile_content
    )
        ? result.profile_content
        : [];

    // ============================================
    // TIPOS DE PERFIL
    // ============================================

    const profileTypes = {
        PREDOMINANTE: "Perfil predominante",
        MISTO_2: "Perfil misto de duas cores",
        MISTO_3: "Perfil misto de três cores",
        EQUILIBRADO: "Perfil equilibrado"
    };

    const profileType =
        profileTypes[profile?.profile_type] ??
        "Perfil de comunicação";

    // ============================================
    // CORES DO PERFIL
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
    // CONTEÚDOS PERSONALIZADOS
    // ============================================

    function normalize(text) {

        return String(text ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim()
            .toLowerCase();

    }

    function getContent(...names) {

        const normalizedNames = names.map(normalize);

        const section = profileContent.find(
            (item) =>
                normalizedNames.includes(
                    normalize(item.section_name)
                )
        );

        return section?.content ?? null;

    }

    const about = getContent(
        "Sobre Ti"
    );

    const strengths = getContent(
        "Pontos Fortes"
    );

    const challenges = getContent(
        "Pontos a Melhorar",
        "Aspetos a Desenvolver"
    );

    const recommendations = getContent(
        "Recomendações",
        "Conselho Personalizado"
    );

    // ============================================
    // ESTILO INDIVIDUAL SELECIONADO
    // ============================================

    const s = STYLE_ORDER.includes(selected)
        ? STYLES[selected]
        : null;

    function formatPercentage(value) {

        return new Intl.NumberFormat("pt-PT", {
            maximumFractionDigits: 2
        }).format(Number(value) || 0);

    }

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div>

            <PageHead

                eyebrow="O meu estilo"

                title={
                    hasResult
                        ? profile.name
                        : "Descobre o teu estilo"
                }

                text={
                    hasResult
                        ? "Conhece melhor o teu perfil de comunicação e aprende a relacionar-te com os diferentes estilos."
                        : "Realiza o quiz para descobrires o teu perfil ou explora os quatro estilos de comunicação."
                }

            />

            {/* UTILIZADOR SEM RESULTADO */}

            {!hasResult && (

                <div className="mb-8 rounded-3xl bg-card p-6 shadow-soft md:p-8">

                    <Eyebrow>
                        Perfil por descobrir
                    </Eyebrow>

                    <h2 className="mt-3 text-2xl">

                        Qual é o teu perfil?

                    </h2>

                    <p className="mt-3 max-w-xl text-muted-foreground">

                        Ainda não tens um resultado disponível.
                        Responde às 35 perguntas e descobre
                        qual dos 15 perfis melhor representa
                        a tua forma de comunicar.

                    </p>

                    <div className="mt-6">

                        <Link
                            to="/quiz"
                            className={btnClass("dark")}
                        >

                            Realizar quiz

                        </Link>

                    </div>

                </div>

            )}

            {/* SEPARADORES DE NAVEGAÇÃO */}

            <div className="flex flex-wrap gap-2">

                {hasResult && (

                    <button

                        type="button"

                        onClick={() => setSel("profile")}

                        aria-pressed={selected === "profile"}

                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                            selected === "profile"
                                ? "bg-card font-semibold shadow-soft"
                                : "hover:bg-accent"
                        }`}

                    >

                        <span
                            className="size-2.5 rounded-full"
                            style={{
                                background: profileBackground
                            }}
                        />

                        O meu perfil

                    </button>

                )}

                {STYLE_ORDER.map((key) => (

                    <button

                        key={key}

                        type="button"

                        onClick={() => setSel(key)}

                        aria-pressed={selected === key}

                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                            selected === key
                                ? "bg-card font-semibold shadow-soft"
                                : "hover:bg-accent"
                        }`}

                    >

                        <span
                            className={`size-2.5 rounded-full ${STYLES[key].bg}`}
                        />

                        {STYLES[key].name}

                        {identifiedStyles.includes(key) && (

                            <span className="text-xs text-muted-foreground">

                                · tu

                            </span>

                        )}

                    </button>

                ))}

            </div>

            {/* PERFIL PERSONALIZADO */}

            {selected === "profile" && hasResult ? (

                <>

                    <div className="animate-rise mt-10 rounded-3xl bg-card p-8 shadow-soft md:p-12">

                        <span
                            className="block h-1 w-16 rounded-full"
                            style={{
                                background: profileBackground
                            }}
                        />

                        <div className="mt-6">

                            <Eyebrow>
                                {profileType}
                            </Eyebrow>

                            <h2 className="mt-3 font-display text-4xl">

                                {profile.name}

                            </h2>

                        </div>

                        {/* CORES IDENTIFICADAS */}

                        <div className="mt-6 flex flex-wrap gap-2">

                            {identifiedStyles.map((key) => (

                                <div
                                    key={key}
                                    className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
                                >

                                    <span
                                        className="size-3 rounded-full"
                                        style={{
                                            background: STYLES[key].color
                                        }}
                                    />

                                    {STYLES[key].name}

                                </div>

                            ))}

                        </div>

                        {/* DESCRIÇÃO DO PERFIL */}

                        <p className="mt-6 max-w-3xl whitespace-pre-line font-display text-2xl leading-snug">

                            {about ??
                                "O teu perfil foi identificado com base nas respostas ao quiz de comunicação."}

                        </p>

                        {/* PERCENTAGENS */}

                        <div className="mt-10 grid gap-6 sm:grid-cols-2">

                            {STYLE_ORDER.map((key) => (

                                <div key={key}>

                                    <div className="flex justify-between text-sm">

                                        <span>
                                            {STYLES[key].name}
                                        </span>

                                        <span className="font-semibold">

                                            {formatPercentage(scores[key])}%

                                        </span>

                                    </div>

                                    <div className="mt-2 h-1.5 rounded-full bg-muted">

                                        <div

                                            className={`h-full rounded-full ${STYLES[key].bg}`}

                                            style={{
                                                width: `${Math.min(
                                                    100,
                                                    Math.max(
                                                        0,
                                                        Number(scores[key]) || 0
                                                    )
                                                )}%`
                                            }}

                                        />

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* INFORMAÇÕES PERSONALIZADAS */}

                        <div className="mt-12 grid gap-10 md:grid-cols-3">

                            {[
                                ["Pontos fortes", strengths],
                                ["Pontos a melhorar", challenges],
                                ["Para evoluíres", recommendations]
                            ].map(([title, content]) => (

                                <div key={title}>

                                    <Eyebrow>
                                        {title}
                                    </Eyebrow>

                                    <p className="mt-4 whitespace-pre-line leading-relaxed">

                                        {content ??
                                            "Conteúdo ainda não disponível."}

                                    </p>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* BOTÕES DO PERFIL */}

                    <div className="mt-8 flex flex-wrap gap-3">

                        <Link
                            to="/conteudos"
                            className={btnClass("dark")}
                        >

                            Explorar o meu perfil

                        </Link>

                        <Link
                            to="/resultados"
                            className={btnClass("ghost")}
                        >

                            Consultar resultados

                        </Link>

                        <Link
                            to="/treinar"
                            className={btnClass("ghost")}
                        >

                            Treinar comunicação

                        </Link>

                    </div>

                </>

            ) : s ? (

                <>

                    {/* EXPLORAÇÃO DE UM ESTILO INDIVIDUAL */}

                    <div

                        key={selected}

                        className="animate-rise mt-10 rounded-3xl bg-card p-8 shadow-soft md:p-12"

                    >

                        <span
                            className={`block h-1 w-16 rounded-full ${s.bg}`}
                        />

                        <h2 className={`mt-6 font-display text-3xl ${s.text}`}>

                            {s.name} — {s.tag.toLowerCase()}

                        </h2>

                        <p className="mt-6 max-w-2xl font-display text-2xl leading-snug">

                            {s.summary}

                        </p>

                        {identifiedStyles.includes(selected) && (

                            <p className="mt-4 text-sm font-medium text-muted-foreground">

                                Este estilo faz parte do teu perfil
                                de comunicação.

                            </p>

                        )}

                        <div className="mt-10 grid gap-10 md:grid-cols-3">

                            {[
                                ["Forças", s.strengths],
                                ["Desafios", s.challenges],
                                [
                                    "Como comunicar com este estilo",
                                    s.tips
                                ]
                            ].map(([title, items]) => (

                                <div key={title}>

                                    <Eyebrow>
                                        {title}
                                    </Eyebrow>

                                    <ul className="mt-4 space-y-3">

                                        {(items ?? []).map((item) => (

                                            <li

                                                key={item}

                                                className="border-b border-border/60 pb-3"

                                            >

                                                {item}

                                            </li>

                                        ))}

                                    </ul>

                                </div>

                            ))}

                        </div>

                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">

                        <Link
                            to="/treinar"
                            className={btnClass("dark")}
                        >

                            Ir para o treino

                        </Link>

                        <Link
                            to="/conteudos"
                            className={btnClass("ghost")}
                        >

                            Ver conteúdos

                        </Link>

                    </div>

                </>

            ) : (

                /* NENHUM ESTILO SELECIONADO */

                <div className="mt-10 rounded-3xl bg-card p-8 text-center shadow-soft md:p-12">

                    <h2 className="text-2xl">

                        Explora os quatro estilos

                    </h2>

                    <p className="mt-3 text-muted-foreground">

                        Seleciona uma das cores acima para
                        conheceres as suas características,
                        forças e desafios.

                    </p>

                </div>

            )}

        </div>

    );
}

export default MyStyle;
