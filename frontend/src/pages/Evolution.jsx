
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
    LoaderCircle,
    AlertCircle,
    TrendingUp,
    TrendingDown,
    Minus,
    BarChart3
} from "lucide-react";

import {
    Eyebrow,
    PageHead,
    Btn,
    btnClass
} from "@/components/chroma/ui";

import {
    STYLES,
    STYLE_ORDER
} from "@/lib/chroma";

import {
    getToken,
    clearSession
} from "@/lib/session";

import {
    getEvolution,
    getDashboard
} from "@/lib/api";

// ============================================
// IDENTIFICADORES DOS ESTILOS
// ============================================

const STYLE_IDS = {
    vermelho: 1,
    amarelo: 2,
    verde: 3,
    azul: 4
};

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

function validScore(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return null;
    }

    const number = Number(value);

    if (
        !Number.isFinite(number) ||
        number < 0 ||
        number > 100
    ) {
        return null;
    }

    return number;

}

function formatNumber(value) {

    if (
        value === null ||
        value === undefined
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

    if (
        value === null ||
        value === undefined
    ) {
        return "—";
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        return "—";
    }

    return `${number > 0 ? "+" : ""}${formatNumber(number)} pp`;

}

function formatWeek(value) {

    if (!value) return "—";

    const date = new Date(
        `${String(value).slice(0, 10)}T00:00:00`
    );

    if (Number.isNaN(date.getTime())) {
        return "—";
    }

    return date.toLocaleDateString("pt-PT", {
        day: "2-digit",
        month: "2-digit"
    });

}

function dateKey(date) {

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

// ============================================
// GERAR AS ÚLTIMAS OITO SEMANAS
// ============================================

function buildWeeks(weekly = []) {

    const currentWeek = new Date();

    currentWeek.setHours(0, 0, 0, 0);

    const day =
        (currentWeek.getDay() + 6) % 7;

    currentWeek.setDate(
        currentWeek.getDate() - day
    );

    return Array.from(
        { length: 8 },
        (_, index) => {

            const start = new Date(currentWeek);

            start.setDate(
                start.getDate() - (7 - index) * 7
            );

            const key = dateKey(start);

            const existing = weekly.find(
                (item) =>
                    String(item.week_start)
                        .slice(0, 10) === key
            );

            return {
                key,
                week: formatWeek(key),
                value: validScore(
                    existing?.average_score
                ),
                count: Number(
                    existing?.trainings ?? 0
                )
            };

        }
    );

}

// ============================================
// PÁGINA DE EVOLUÇÃO
// ============================================

function Evolution() {

    const [evolutionData, setEvolutionData] =
        useState(null);

    const [dashboardData, setDashboardData] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [dashboardError, setDashboardError] =
        useState("");

    const [reloadKey, setReloadKey] =
        useState(0);

    // ============================================
    // CARREGAR ESTATÍSTICAS DA API
    // ============================================

    useEffect(() => {

        let active = true;

        async function loadStatistics() {

            setLoading(true);
            setError("");
            setDashboardError("");

            const token = getToken();

            if (!token) {

                clearSession();

                return;

            }

            try {

                // Pedir os dois conjuntos de dados
                // em simultâneo.

                const [
                    evolutionResponse,
                    dashboardResponse
                ] = await Promise.allSettled([

                    getEvolution(token),

                    getDashboard(token)

                ]);

                if (
                    !active ||
                    getToken() !== token
                ) {
                    return;
                }

                // Verificar se a sessão expirou.

                const unauthorized = [

                    evolutionResponse,

                    dashboardResponse

                ].some(
                    (response) =>
                        response.status === "rejected" &&
                        response.reason?.status === 401
                );

                if (unauthorized) {

                    clearSession();

                    return;

                }

                // Processar evolução semanal.

                if (
                    evolutionResponse.status === "fulfilled"
                ) {

                    const data =
                        evolutionResponse.value;

                    if (
                        Array.isArray(data?.weekly) &&
                        Array.isArray(data?.by_style)
                    ) {

                        setEvolutionData(data);

                    } else {

                        setError(
                            "O servidor devolveu dados de evolução inválidos."
                        );

                    }

                } else {

                    const err =
                        evolutionResponse.reason;

                    setError(
                        err?.status === 404 ||
                        err?.status === 501
                            ? "A consulta da evolução ainda não está disponível no servidor."
                            : err?.message ||
                                "Não foi possível carregar a evolução."
                    );

                }

                // Processar estatísticas gerais.

                if (
                    dashboardResponse.status === "fulfilled" &&
                    dashboardResponse.value &&
                    typeof dashboardResponse.value === "object"
                ) {

                    setDashboardData(
                        dashboardResponse.value
                    );

                } else {

                    setDashboardError(
                        "As estatísticas gerais ainda não estão disponíveis."
                    );

                }

            } catch (err) {

                if (
                    active &&
                    getToken() === token
                ) {

                    setError(
                        err.message ||
                        "Não foi possível carregar as estatísticas."
                    );

                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }

        }

        loadStatistics();

        return () => {
            active = false;
        };

    }, [reloadKey]);

    // ============================================
    // EVOLUÇÃO SEMANAL
    // ============================================

    const weekly = buildWeeks(
        evolutionData?.weekly ?? []
    );

    const hasEvolution = weekly.some(
        (item) => item.value !== null
    );

    const hasTrainings = weekly.some(
        (item) => item.count > 0
    );

    // ============================================
    // DESEMPENHO POR INTERLOCUTOR
    // ============================================

    const byStyle = STYLE_ORDER.map(
        (key) => {

            const existing =
                evolutionData?.by_style?.find(
                    (item) =>
                        Number(item.style_id) ===
                        STYLE_IDS[key]
                );

            return {
                key,
                value: validScore(
                    existing?.average_score
                ),
                count: Number(
                    existing?.trainings ?? 0
                )
            };

        }
    );

    // ============================================
    // ESTATÍSTICAS MENSAIS
    // ============================================

    const growth =
        dashboardData?.growth ?? null;

    const statistics = [

        [
            "Treinos este mês",
            dashboardData?.trainings ?? null
        ],

        [
            "Conversas",
            dashboardData?.conversations ?? null
        ],

        [
            "Minutos de prática",
            dashboardData?.minutes ?? null
        ],

        [
            "Melhoria",
            formatGrowth(growth)
        ]

    ];

    const averageScore = validScore(
        dashboardData?.average_score
    );

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div>

            <PageHead

                eyebrow="Evolução"

                title="O teu progresso"

                text="Acompanha o teu desempenho, identifica os teus pontos fortes e melhora a forma como comunicas."

            />

            {/* CARREGAMENTO */}

            {loading ? (

                <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">

                    <LoaderCircle className="size-8 animate-spin text-primary" />

                    <p className="text-sm text-muted-foreground">

                        A carregar as tuas estatísticas…

                    </p>

                </div>

            ) : (

                <>

                    {/* ERRO AO CARREGAR EVOLUÇÃO */}

                    {error && (

                        <div
                            role="alert"
                            className="mb-8 rounded-3xl border border-border/70 bg-card p-6 shadow-soft"
                        >

                            <div className="flex items-start gap-3">

                                <AlertCircle className="mt-1 size-5 shrink-0 text-chroma-red" />

                                <div>

                                    <h2 className="font-semibold">

                                        Não foi possível carregar a evolução

                                    </h2>

                                    <p className="mt-2 text-sm text-muted-foreground">

                                        {error}

                                    </p>

                                    <Btn
                                        type="button"
                                        variant="ghost"
                                        className="mt-4"
                                        onClick={() =>
                                            setReloadKey(
                                                (previous) => previous + 1
                                            )
                                        }
                                    >

                                        Tentar novamente

                                    </Btn>

                                </div>

                            </div>

                        </div>

                    )}

                    {/* GRÁFICO DE EVOLUÇÃO */}

                    {!error && (

                        <section className="rounded-3xl bg-card p-6 shadow-soft md:p-8">

                            <div className="mb-8 flex flex-wrap items-start justify-between gap-5">

                                <div>

                                    <Eyebrow>

                                        Evolução semanal

                                    </Eyebrow>

                                    <h2 className="mt-3 font-display text-2xl md:text-3xl">

                                        As últimas oito semanas

                                    </h2>

                                    <p className="mt-2 text-sm text-muted-foreground">

                                        Pontuação média dos treinos, de 0 a 100.

                                    </p>

                                </div>

                                <BarChart3 className="size-7 text-muted-foreground" />

                            </div>

                            {/* UTILIZADOR SEM TREINOS */}

                            {!hasTrainings && (

                                <div className="mb-8 rounded-2xl bg-background p-6 text-center">

                                    <h3 className="font-display text-xl">

                                        A tua evolução começa aqui.

                                    </h3>

                                    <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">

                                        Realiza treinos de comunicação
                                        para acompanhares o teu progresso
                                        ao longo do tempo.

                                    </p>

                                    <Link
                                        to="/treinar"
                                        className={`${btnClass("dark")} mt-5`}
                                    >

                                        Começar a treinar

                                    </Link>

                                </div>

                            )}

                            {hasTrainings && !hasEvolution && (

                                <p className="mb-6 text-sm text-muted-foreground">

                                    Já tens treinos realizados,
                                    mas ainda não existem pontuações
                                    disponíveis para estas semanas.

                                </p>

                            )}

                            {/* GRÁFICO */}

                            <div className="flex gap-3 md:gap-5">

                                {/* ESCALA VERTICAL */}

                                <div className="flex h-[200px] flex-col justify-between text-right text-xs text-muted-foreground">

                                    {[
                                        100,
                                        75,
                                        50,
                                        25,
                                        0
                                    ].map((value) => (

                                        <span key={value}>

                                            {value}

                                        </span>

                                    ))}

                                </div>

                                <div className="min-w-0 flex-1">

                                    <div className="relative">

                                        {/* LINHAS DO GRÁFICO */}

                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 flex h-[200px] flex-col justify-between"
                                        >

                                            {[0, 1, 2, 3, 4].map(
                                                (index) => (

                                                    <div
                                                        key={index}
                                                        className="border-t border-border/60"
                                                    />

                                                )
                                            )}

                                        </div>

                                        {/* BARRAS */}

                                        <div className="relative flex h-[200px] items-end gap-2 md:gap-5">

                                            {weekly.map((item, index) => (

                                                <div
                                                    key={item.key}
                                                    className="group relative flex h-full flex-1 items-end justify-center"
                                                >

                                                    <div

                                                        title={`${item.week}: ${
                                                            item.value === null
                                                                ? "Sem pontuação"
                                                                : `${formatNumber(item.value)}/100`
                                                        } · ${item.count} treinos`}

                                                        aria-label={`${item.week}: ${
                                                            item.value === null
                                                                ? "Sem pontuação"
                                                                : formatNumber(item.value)
                                                        }`}

                                                        className={`relative w-full max-w-[72px] origin-bottom animate-rise rounded-t-lg transition ${
                                                            item.value !== null
                                                                ? "bg-primary/85 group-hover:bg-primary"
                                                                : "bg-muted"
                                                        }`}

                                                        style={{

                                                            height: `${
                                                                item.value === null
                                                                    ? 4
                                                                    : Math.max(
                                                                        item.value * 2,
                                                                        2
                                                                    )
                                                            }px`,

                                                            animationDelay:
                                                                `${index * 60}ms`

                                                        }}

                                                    >

                                                        {item.value !== null && (

                                                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold">

                                                                {formatNumber(
                                                                    item.value
                                                                )}

                                                            </span>

                                                        )}

                                                    </div>

                                                </div>

                                            ))}

                                        </div>

                                    </div>

                                    {/* DATAS */}

                                    <div className="mt-3 flex gap-2 md:gap-5">

                                        {weekly.map((item) => (

                                            <div
                                                key={item.key}
                                                className="min-w-0 flex-1 text-center"
                                            >

                                                <p className="text-[10px] text-muted-foreground md:text-xs">

                                                    {item.week}

                                                </p>

                                                <p className="mt-1 text-[10px] text-muted-foreground">

                                                    {item.count > 0
                                                        ? `${item.count} tr.`
                                                        : "—"}

                                                </p>

                                            </div>

                                        ))}

                                    </div>

                                </div>

                            </div>

                            <p className="mt-8 text-xs text-muted-foreground">

                                As semanas sem pontuação disponível
                                são apresentadas a cinzento.

                            </p>

                        </section>

                    )}

                    {/* ESTATÍSTICAS DO MÊS */}

                    <section className="mt-12">

                        <Eyebrow>

                            O teu desempenho este mês

                        </Eyebrow>

                        {dashboardError && (

                            <div className="mt-4 rounded-2xl border border-border/70 p-4">

                                <p className="text-sm text-muted-foreground">

                                    {dashboardError}

                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setReloadKey(
                                            (previous) => previous + 1
                                        )
                                    }
                                    className="mt-3 text-sm font-semibold underline"
                                >

                                    Tentar novamente

                                </button>

                            </div>

                        )}

                        <dl className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">

                            {statistics.map(([label, value]) => (

                                <div
                                    key={label}
                                    className="rounded-3xl bg-card p-5 shadow-soft md:p-7"
                                >

                                    <dd className="font-display text-3xl md:text-4xl">

                                        {typeof value === "string"
                                            ? value
                                            : formatNumber(value)}

                                    </dd>

                                    <dt className="mt-2 text-sm text-muted-foreground">

                                        {label}

                                    </dt>

                                </div>

                            ))}

                        </dl>

                    </section>

                    {/* DESEMPENHO GERAL E POR ESTILO */}

                    <section className="mt-12 grid gap-6 md:grid-cols-2">

                        {/* PONTUAÇÃO MÉDIA */}

                        <div className="rounded-3xl bg-card p-8 shadow-soft">

                            <Eyebrow>

                                Pontuação média mensal

                            </Eyebrow>

                            <div className="mt-8 flex items-center gap-5">

                                <p className="font-display text-6xl">

                                    {formatNumber(
                                        averageScore
                                    )}

                                </p>

                                <span className="text-sm text-muted-foreground">

                                    /100

                                </span>

                            </div>

                            <div className="mt-5 h-2 rounded-full bg-muted">

                                <div
                                    className="h-full rounded-full bg-primary transition-all"
                                    style={{
                                        width: `${
                                            averageScore ?? 0
                                        }%`
                                    }}
                                />

                            </div>

                            <div className="mt-6 flex items-center gap-2 text-sm">

                                {growth === null ? (

                                    <>

                                        <Minus className="size-5 text-muted-foreground" />

                                        <span className="text-muted-foreground">

                                            Ainda não existem dados suficientes para comparar meses.

                                        </span>

                                    </>

                                ) : Number(growth) > 0 ? (

                                    <>

                                        <TrendingUp className="size-5 text-chroma-green" />

                                        <span>

                                            {formatGrowth(growth)}
                                            {" "}face ao mês anterior

                                        </span>

                                    </>

                                ) : Number(growth) < 0 ? (

                                    <>

                                        <TrendingDown className="size-5 text-chroma-red" />

                                        <span>

                                            {formatGrowth(growth)}
                                            {" "}face ao mês anterior

                                        </span>

                                    </>

                                ) : (

                                    <>

                                        <Minus className="size-5 text-muted-foreground" />

                                        <span>

                                            Sem alteração face ao mês anterior

                                        </span>

                                    </>

                                )}

                            </div>

                            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">

                                A melhoria corresponde à diferença,
                                em pontos percentuais, entre as
                                pontuações médias dos dois meses.

                            </p>

                        </div>

                        {/* DESEMPENHO POR INTERLOCUTOR */}

                        <div className="rounded-3xl bg-card p-8 shadow-soft">

                            <Eyebrow>

                                Desempenho por interlocutor

                            </Eyebrow>

                            {error ? (

                                <p className="mt-6 text-sm text-muted-foreground">

                                    Estatísticas por interlocutor indisponíveis.

                                </p>

                            ) : (

                                <div className="mt-7 space-y-6">

                                    {byStyle.map((item) => (

                                        <div key={item.key}>

                                            <div className="flex items-center justify-between gap-3 text-sm">

                                                <span className="flex items-center gap-2">

                                                    <span
                                                        className={`size-3 rounded-full ${STYLES[item.key].bg}`}
                                                    />

                                                    {STYLES[item.key].name}

                                                </span>

                                                <span className="font-semibold">

                                                    {formatNumber(
                                                        item.value
                                                    )}

                                                    {item.value !== null &&
                                                        "/100"}

                                                </span>

                                            </div>

                                            <div className="mt-2 h-1.5 rounded-full bg-muted">

                                                <div
                                                    className={`h-full rounded-full transition-all ${STYLES[item.key].bg}`}
                                                    style={{
                                                        width: `${
                                                            item.value ?? 0
                                                        }%`
                                                    }}
                                                />

                                            </div>

                                            <p className="mt-2 text-xs text-muted-foreground">

                                                {item.count === 0
                                                    ? "Ainda sem treinos"
                                                    : `${item.count} ${
                                                        item.count === 1
                                                            ? "treino"
                                                            : "treinos"
                                                    }`}

                                            </p>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </section>

                    {/* MENSAGEM FINAL */}

                    <section className="mt-12 rounded-3xl bg-primary p-8 text-primary-foreground md:p-10">

                        <Eyebrow className="text-primary-foreground/60">

                            Continua a evoluir

                        </Eyebrow>

                        <h2 className="mt-3 font-display text-3xl">

                            Cada conversa conta.

                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-75">

                            Experimenta diferentes cenários e
                            interlocutores. A prática ajuda-te
                            a identificar novas formas de
                            comunicar e a desenvolver a tua
                            capacidade de adaptação.

                        </p>

                        <Link
                            to="/treinar"
                            className="mt-6 inline-flex rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:opacity-90"
                        >

                            Iniciar novo treino

                        </Link>

                    </section>

                </>

            )}

        </div>

    );

}

export default Evolution;
