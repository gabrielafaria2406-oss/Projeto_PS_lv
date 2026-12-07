
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { ColorWheel } from "@/components/chroma/ColorWheel";
import { Eyebrow } from "@/components/chroma/ui";

import {
    STYLES,
    STYLE_ORDER,
    ZERO_SCORES
} from "@/lib/chroma";

import { useUser } from "@/lib/session";

function Home() {

    const user = useUser();

    // ============================================
    // DADOS DO UTILIZADOR
    // ============================================

    const first =
        user.name?.trim().split(/\s+/)[0] || "Utilizador";

    const scores = {
        ...ZERO_SCORES,
        ...user.scores
    };

    const result = user.quizResult ?? null;

    const profile =
        user.profile ?? result?.profile ?? null;

    const hasResult = Boolean(profile);

    // ============================================
    // ESTILOS DE COMUNICAÇÃO
    // ============================================

    const identifiedStyles = [...new Set(
        (
            user.identifiedStyles?.length
                ? user.identifiedStyles
                : result?.identified_styles ?? []
        )
            .map((name) => String(name).toLowerCase())
            .filter((name) => STYLE_ORDER.includes(name))
    )];

    const primaryStyle =
        profile?.profile_type === "PREDOMINANTE" &&
        identifiedStyles.length === 1
            ? identifiedStyles[0]
            : null;

    const profileName =
        profile?.name ?? "Perfil por descobrir";

    const profileColors = identifiedStyles.map(
        (key) => STYLES[key].color
    );

    // ============================================
    // CORES DO AVATAR
    // ============================================

    let avatarBackground = "var(--ink, #291F1F)";

    if (profileColors.length === 1) {

        avatarBackground = profileColors[0];

    } else if (profileColors.length > 1) {

        const segments = profileColors.map(
            (color, index) => {

                const start =
                    (index / profileColors.length) * 100;

                const end =
                    ((index + 1) / profileColors.length) * 100;

                return `${color} ${start}% ${end}%`;

            }
        );

        avatarBackground =
            `conic-gradient(${segments.join(", ")})`;

    }

    // ============================================
    // DATA ATUAL
    // ============================================

    const currentDate = new Intl.DateTimeFormat("pt-PT", {
        month: "long",
        year: "numeric"
    }).format(new Date());

    const formattedDate =
        currentDate.charAt(0).toUpperCase() +
        currentDate.slice(1);

    // ============================================
    // FORMATAÇÃO DE VALORES
    // ============================================

    function formatNumber(value) {

        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            return "—";
        }

        const number = Number(value);

        if (!Number.isFinite(number)) {
            return "—";
        }

        return new Intl.NumberFormat("pt-PT", {
            maximumFractionDigits: 2
        }).format(number);

    }

    function formatGrowth(value) {

        if (value === null || value === undefined) {
            return "—";
        }

        const number = Number(value);

        if (!Number.isFinite(number)) {
            return "—";
        }

        return `${number > 0 ? "+" : ""}${formatNumber(number)} pp`;

    }

    // ============================================
    // ESTATÍSTICAS
    // ============================================

    // Dados recebidos através do endpoint
    // /api/dashboard e guardados na sessão.

    const statistics = [

        ["Treinos", formatNumber(user.trainings)],

        ["Conversas", formatNumber(user.conversations)],

        ["Minutos", formatNumber(user.minutes)],

        ["Evolução", formatGrowth(user.growth)]

    ];

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div>

            <section className="grid items-center gap-14 md:grid-cols-[1fr_1.05fr]">

                <div className="animate-rise">

                    {/* SAUDAÇÃO */}

                    <div className="flex items-center gap-5">

                        <div
                            className="grid size-20 shrink-0 place-items-center rounded-full font-display text-3xl text-primary-foreground ring-8 ring-card"
                            style={{
                                background: avatarBackground
                            }}
                        >

                            {first.charAt(0).toUpperCase()}

                        </div>

                        <div>

                            <Eyebrow>
                                {formattedDate}
                            </Eyebrow>

                            <h1 className="mt-1 text-4xl md:text-5xl">

                                Olá, {first}!

                            </h1>

                        </div>

                    </div>

                    {/* MENSAGEM DE BOAS-VINDAS */}

                    <p className="mt-6 max-w-md text-lg text-muted-foreground">

                        {hasResult
                            ? "Cada conversa é uma oportunidade de te conheceres melhor. Continua — estás a evoluir."
                            : "Descobre a tua forma de comunicar e dá o primeiro passo para compreenderes melhor os outros."
                        }

                    </p>

                    {/* PERFIL DE COMUNICAÇÃO */}

                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">

                        <div>

                            <Eyebrow>
                                O teu perfil
                            </Eyebrow>

                            <p className="mt-1 flex items-center gap-2 font-display text-2xl">

                                <span
                                    className="size-3 shrink-0 rounded-full"
                                    style={{
                                        background: avatarBackground
                                    }}
                                />

                                {profileName}

                            </p>

                            {/* CORES IDENTIFICADAS */}

                            {identifiedStyles.length > 0 && (

                                <div className="mt-3 flex flex-wrap gap-3">

                                    {identifiedStyles.map((key) => (

                                        <span
                                            key={key}
                                            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
                                        >

                                            <span
                                                className="size-2.5 rounded-full"
                                                style={{
                                                    background: STYLES[key].color
                                                }}
                                            />

                                            {STYLES[key].name}

                                        </span>

                                    ))}

                                </div>

                            )}

                        </div>

                        {/* ESTADO DO QUIZ */}

                        <div className="min-w-48 flex-1">

                            <div className="flex items-center justify-between gap-3">

                                <Eyebrow>
                                    Autoconhecimento
                                </Eyebrow>

                                <span className="text-sm font-semibold">

                                    {hasResult
                                        ? "Concluído"
                                        : "Por iniciar"
                                    }

                                </span>

                            </div>

                            <div className="mt-2 h-1.5 rounded-full bg-muted">

                                <div
                                    className="h-full rounded-full bg-primary transition-all duration-500"
                                    style={{
                                        width: hasResult ? "100%" : "0%"
                                    }}
                                />

                            </div>

                            <p className="mt-2 text-xs text-muted-foreground">

                                {hasResult
                                    ? "Perfil de comunicação identificado."
                                    : "Realiza o quiz para descobrires o teu perfil."
                                }

                            </p>

                        </div>

                    </div>

                    {/* ESTATÍSTICAS */}

                    <dl className="mt-12 grid grid-cols-2 gap-y-8 border-t border-border/70 pt-8 sm:grid-cols-4">

                        {statistics.map(([label, value]) => (

                            <div key={label}>

                                <dd className="font-display text-3xl">

                                    {value}

                                </dd>

                                <dt className="mt-1 text-sm text-muted-foreground">

                                    {label}

                                </dt>

                            </div>

                        ))}

                    </dl>

                    {/* INDISPONIBILIDADE DAS ESTATÍSTICAS */}

                    {user.dataStatus?.dashboard !== "available" && (

                        <p className="mt-4 text-xs text-muted-foreground">

                            As estatísticas de treino ainda não estão disponíveis.

                        </p>

                    )}

                </div>

                {/* RODA DE CORES */}

                <ColorWheel

                    scores={scores}

                    highlight={primaryStyle}

                    className="mx-auto w-full max-w-[460px]"

                    center={

                        <div>

                            {!hasResult ? (

                                <>

                                    <p className="font-display text-4xl">

                                        0%

                                    </p>

                                    <p className="text-sm text-muted-foreground">

                                        Por descobrir

                                    </p>

                                </>

                            ) : primaryStyle ? (

                                <>

                                    <p className="font-display text-4xl">

                                        {formatNumber(
                                            scores[primaryStyle]
                                        )}%

                                    </p>

                                    <p className="text-sm text-muted-foreground">

                                        {STYLES[primaryStyle].name}

                                    </p>

                                </>

                            ) : (

                                <>

                                    <p className="font-display text-4xl">

                                        {identifiedStyles.length}

                                    </p>

                                    <p className="text-sm text-muted-foreground">

                                        Estilos identificados

                                    </p>

                                    <div className="mt-3 flex justify-center gap-1.5">

                                        {identifiedStyles.map((key) => (

                                            <span
                                                key={key}
                                                className="size-3 rounded-full"
                                                style={{
                                                    background: STYLES[key].color
                                                }}
                                            />

                                        ))}

                                    </div>

                                </>

                            )}

                        </div>

                    }

                />

            </section>

            {/* CARTÕES PRINCIPAIS */}

            <section className="mt-20 grid gap-5 md:grid-cols-2">

                {/* CARTÃO DO QUIZ */}

                <Link
                    to="/quiz"
                    className="group relative overflow-hidden rounded-3xl bg-card p-8 shadow-soft transition duration-500 hover:-translate-y-1 md:p-10"
                >

                    <div className="absolute -right-10 -top-10 grid size-40 grid-cols-2 overflow-hidden rounded-full opacity-90 transition duration-700 group-hover:rotate-45">

                        <span className="bg-chroma-red" />
                        <span className="bg-chroma-yellow" />
                        <span className="bg-chroma-blue" />
                        <span className="bg-chroma-green" />

                    </div>

                    <Eyebrow>

                        Quiz · 35 perguntas

                    </Eyebrow>

                    <h2 className="mt-16 text-3xl">

                        Qual é o teu estilo?

                    </h2>

                    <p className="mt-2 max-w-sm text-muted-foreground">

                        {hasResult
                            ? "Refaz o quiz e explora possíveis mudanças na tua forma de comunicar."
                            : "Realiza o quiz e descobre o teu perfil de comunicação."
                        }

                    </p>

                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">

                        {hasResult
                            ? "Repetir quiz"
                            : "Começar"
                        }

                        <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />

                    </span>

                </Link>

                {/* CARTÃO DE TREINO COM IA */}

                <Link
                    to="/treinar"
                    className="group relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground transition duration-500 hover:-translate-y-1 md:p-10"
                >

                    <Eyebrow className="text-primary-foreground/60">

                        Treino com IA

                    </Eyebrow>

                    <h2 className="mt-16 text-3xl">

                        Praticar uma conversa

                    </h2>

                    <p className="mt-2 max-w-sm opacity-70">

                        Simula situações reais com interlocutores de cada cor.

                    </p>

                    <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">

                        Treinar agora

                        <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />

                    </span>

                </Link>

            </section>

            {/* LINKS COMPLEMENTARES */}

            <div className="mt-8 flex flex-wrap gap-6 text-sm">

                {hasResult && (

                    <Link
                        to="/resultados"
                        className="underline-offset-4 hover:underline"
                    >

                        Ver o meu resultado →

                    </Link>

                )}

                <Link
                    to="/conteudos"
                    className="underline-offset-4 hover:underline"
                >

                    Conteúdos educativos →

                </Link>

                <Link
                    to="/evolucao"
                    className="underline-offset-4 hover:underline"
                >

                    Evolução e estatísticas →

                </Link>

            </div>

        </div>

    );

}

export default Home;
