
import { Link } from "@tanstack/react-router";

import { ColorWheel } from "@/components/chroma/ColorWheel";
import { btnClass, Eyebrow } from "@/components/chroma/ui";

import {
    STYLES,
    STYLE_ORDER,
    ZERO_SCORES
} from "@/lib/chroma";

import { useUser } from "@/lib/session";

function Results() {

    const user = useUser();

    // ============================================
    // RESULTADOS RECEBIDOS DO BACKEND
    // ============================================

    const scores = {
        ...ZERO_SCORES,
        ...user.scores
    };

    const result = user.quizResult ?? null;

    const profile = user.profile ?? result?.profile ?? null;

    const identifiedStyles = [...new Set(
        (
            user.identifiedStyles?.length
                ? user.identifiedStyles
                : result?.identified_styles ?? []
        )
            .map((name) => String(name).toLowerCase())
            .filter((name) => STYLE_ORDER.includes(name))
    )];

    const hasResult = Boolean(profile);

    // ============================================
    // UTILIZADOR SEM RESULTADOS
    // ============================================

    if (!hasResult) {

        return (

            <div className="grid items-center gap-14 md:grid-cols-2">

                <div className="animate-rise">

                    <Eyebrow>O teu resultado</Eyebrow>

                    <h1 className="mt-3 text-5xl md:text-6xl">
                        Perfil por descobrir.
                    </h1>

                    <p className="mt-5 text-lg text-muted-foreground">

                        Ainda não tens um resultado disponível.
                        Realiza o quiz para descobrires o teu
                        perfil de comunicação.

                    </p>

                    <div className="mt-10 flex flex-wrap gap-3">

                        <Link
                            to="/quiz"
                            className={btnClass("dark")}
                        >
                            Realizar quiz
                        </Link>

                        <Link
                            to="/inicio"
                            className={btnClass("ghost")}
                        >
                            Voltar ao início
                        </Link>

                    </div>

                </div>

                <ColorWheel

                    scores={ZERO_SCORES}

                    className="mx-auto w-full max-w-md"

                    center={
                        <div>
                            <p className="font-display text-4xl">
                                0%
                            </p>

                            <p className="mt-2 text-sm text-muted-foreground">
                                Por descobrir
                            </p>
                        </div>
                    }

                />

            </div>

        );
    }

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
        profileTypes[profile.profile_type] ??
        "Perfil de comunicação";

    const isPredominant =
        profile.profile_type === "PREDOMINANTE";

    const isBalanced =
        profile.profile_type === "EQUILIBRADO";

    // ============================================
    // ESTILO PREDOMINANTE
    // ============================================

    const primaryStyle =
        isPredominant && identifiedStyles.length === 1
            ? identifiedStyles[0]
            : null;

    // ============================================
    // CORES DO PERFIL
    // ============================================

    const profileColors = identifiedStyles.map(
        (key) => STYLES[key].color
    );

    let profileTitleStyle = {};

    if (profileColors.length === 1) {

        profileTitleStyle = {
            color: profileColors[0]
        };

    } else if (profileColors.length > 1) {

        profileTitleStyle = {

            backgroundImage:
                `linear-gradient(90deg, ${profileColors.join(", ")})`,

            backgroundClip: "text",

            WebkitBackgroundClip: "text",

            color: "transparent"

        };

    }

    // ============================================
    // DESCRIÇÃO DO PERFIL
    // ============================================

    const profileContent = Array.isArray(
        result?.profile_content
    )
        ? result.profile_content
        : [];

    const about = profileContent.find(
        (section) =>
            section.section_name?.trim().toLowerCase() ===
            "sobre ti"
    );

    let description = about?.content;

    if (!description) {

        if (primaryStyle) {

            description = STYLES[primaryStyle].summary;

        } else if (isBalanced) {

            description =
                "O teu resultado apresenta tendências associadas aos quatro estilos de comunicação.";

        } else {

            description =
                "O teu perfil combina características de diferentes estilos de comunicação.";

        }

    }

    // ============================================
    // ORDENAR PERCENTAGENS
    // ============================================

    const orderedStyles = [...STYLE_ORDER].sort(
        (a, b) => Number(scores[b]) - Number(scores[a])
    );

    function formatPercentage(value) {

        return new Intl.NumberFormat("pt-PT", {
            maximumFractionDigits: 2
        }).format(Number(value) || 0);

    }

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div className="grid items-center gap-14 md:grid-cols-2">

            <div className="animate-rise">

                <Eyebrow>O teu resultado</Eyebrow>

                {/* TIPO DE PERFIL */}

                <p className="mt-4 text-sm font-medium text-muted-foreground">

                    {profileType}

                </p>

                {/* NOME DO PERFIL */}

                <h1 className="mt-3 text-5xl md:text-6xl">

                    És{" "}

                    <span style={profileTitleStyle}>

                        {profile.name}

                    </span>.

                </h1>

                {/* ESTILOS IDENTIFICADOS */}

                <div className="mt-6 flex flex-wrap gap-2">

                    {identifiedStyles.map((key) => (

                        <div
                            key={key}
                            className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium"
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

                {/* DESCRIÇÃO */}

                <p className="mt-5 whitespace-pre-line text-lg text-muted-foreground">

                    {description}

                </p>

                {/* PERCENTAGENS */}

                <div className="mt-10 space-y-4">

                    {orderedStyles.map((key) => (

                        <div key={key}>

                            <div className="flex justify-between text-sm">

                                <span>

                                    {STYLES[key].name}

                                </span>

                                <span className="font-semibold">

                                    {formatPercentage(scores[key])}%

                                </span>

                            </div>

                            <div className="mt-1.5 h-1.5 rounded-full bg-muted">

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

                {/* BOTÕES */}

                <div className="mt-10 flex flex-wrap gap-3">

                    <Link
                        to="/meu-estilo"
                        className={btnClass("dark")}
                    >

                        Explorar o meu estilo

                    </Link>

                    <Link
                        to="/conteudos"
                        className={btnClass("ghost")}
                    >

                        Ver conteúdos

                    </Link>

                    <Link
                        to="/quiz"
                        className={btnClass("ghost")}
                    >

                        Repetir quiz

                    </Link>

                </div>

                {/* AVISO SOBRE O RESULTADO */}

                <p className="mt-8 text-xs leading-relaxed text-muted-foreground">

                    {result?.notice ??
                        "Este resultado representa tendências de comunicação com base nas respostas e não constitui uma avaliação psicológica validada."}

                </p>

            </div>

            {/* RODA DE CORES */}

            <ColorWheel

                scores={scores}

                highlight={primaryStyle}

                className="mx-auto w-full max-w-md"

                center={

                    <div className="w-[52%]">

                        {primaryStyle ? (

                            <>

                                <p className="font-display text-4xl">

                                    {formatPercentage(
                                        scores[primaryStyle]
                                    )}%

                                </p>

                                <p className="mt-2 text-sm text-muted-foreground">

                                    {STYLES[primaryStyle].name}

                                </p>

                            </>

                        ) : (

                            <>

                                <p className="font-display text-4xl">

                                    {identifiedStyles.length}

                                </p>

                                <p className="mt-2 text-sm text-muted-foreground">

                                    Estilos identificados

                                </p>

                                <div className="mt-3 flex justify-center gap-1.5">

                                    {identifiedStyles.map((key) => (

                                        <span

                                            key={key}

                                            className="size-3 rounded-full"

                                            style={{
                                                background:
                                                    STYLES[key].color
                                            }}

                                        />

                                    ))}

                                </div>

                            </>

                        )}

                    </div>

                }

            />

        </div>

    );
}

export default Results;
