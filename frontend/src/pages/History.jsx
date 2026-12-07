
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import {
    MessageCircle,
    ChevronDown,
    ChevronUp,
    LoaderCircle,
    AlertCircle,
    Search,
    Clock,
    CheckCircle2,
    ArrowUpRight
} from "lucide-react";

import {
    PageHead,
    Eyebrow,
    Btn,
    btnClass
} from "@/components/chroma/ui";

import { STYLES } from "@/lib/chroma";

import {
    getToken,
    clearSession
} from "@/lib/session";

import {
    getConversations,
    getConversationMessages,
    getConversationFeedback,
    getScenarios
} from "@/lib/api";

// ============================================
// IDENTIFICADORES DOS ESTILOS
// ============================================

const STYLE_KEYS = {
    1: "vermelho",
    2: "amarelo",
    3: "verde",
    4: "azul"
};

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

function normalize(text) {

    return String(text ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}

function formatDate(value) {

    if (!value) return "Data indisponível";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Data indisponível";
    }

    return new Intl.DateTimeFormat("pt-PT", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }).format(date);

}

function formatTime(value) {

    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    return new Intl.DateTimeFormat("pt-PT", {
        hour: "2-digit",
        minute: "2-digit"
    }).format(date);

}

function formatScore(value) {

    if (value === null || value === undefined) {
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

function getDuration(conversation) {

    if (
        !conversation.started_at ||
        !conversation.finished_at
    ) {
        return null;
    }

    const start = new Date(
        conversation.started_at
    ).getTime();

    const finish = new Date(
        conversation.finished_at
    ).getTime();

    if (
        !Number.isFinite(start) ||
        !Number.isFinite(finish) ||
        finish < start
    ) {
        return null;
    }

    return Math.max(
        1,
        Math.round((finish - start) / 60000)
    );

}

// ============================================
// COMPONENTE DE FEEDBACK
// ============================================

function FeedbackPanel({ feedback, color }) {

    if (!feedback) return null;

    return (

        <div className="mt-8 border-t border-border/70 pt-8">

            <Eyebrow>Feedback personalizado</Eyebrow>

            <div className="mt-5 flex flex-wrap items-center gap-6">

                <div
                    className="grid size-24 shrink-0 place-items-center rounded-full border-4"
                    style={{
                        borderColor: color
                    }}
                >

                    <div className="text-center">

                        <p className="font-display text-3xl">

                            {formatScore(feedback.score)}

                        </p>

                        <p className="text-xs text-muted-foreground">

                            de 100

                        </p>

                    </div>

                </div>

                <div className="min-w-0 flex-1">

                    <h3 className="font-display text-2xl">

                        O teu desempenho

                    </h3>

                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">

                        {feedback.summary ??
                            "Consulta a avaliação dos diferentes aspetos da tua comunicação."}

                    </p>

                </div>

            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">

                {[
                    [
                        "Clareza da comunicação",
                        feedback.clarity_feedback,
                        "#EF393E"
                    ],
                    [
                        "Tom e linguagem",
                        feedback.tone_feedback,
                        "#F8DD3F"
                    ],
                    [
                        "Adaptação ao interlocutor",
                        feedback.adaptation_feedback,
                        "#5AC846"
                    ],
                    [
                        "Sugestões de melhoria",
                        feedback.improvement_suggestion,
                        "#3F85E5"
                    ]
                ].map(([title, content, accent]) => (

                    <article
                        key={title}
                        className="rounded-2xl border border-border/70 p-5"
                    >

                        <span
                            className="block h-1 w-10 rounded-full"
                            style={{
                                background: accent
                            }}
                        />

                        <h4 className="mt-4 font-semibold">

                            {title}

                        </h4>

                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">

                            {content ??
                                "Feedback ainda não disponível."}

                        </p>

                    </article>

                ))}

            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">

                O feedback é gerado automaticamente por
                inteligência artificial e destina-se a
                apoiar a aprendizagem.

            </p>

        </div>

    );

}

// ============================================
// PÁGINA DE HISTÓRICO
// ============================================

function History() {

    const [history, setHistory] = useState([]);
    const [scenarios, setScenarios] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [filter, setFilter] = useState("todos");
    const [search, setSearch] = useState("");

    const [selectedId, setSelectedId] = useState(null);

    const [details, setDetails] = useState({});

    const [detailLoading, setDetailLoading] = useState(false);
    const [detailError, setDetailError] = useState("");

    const [reloadKey, setReloadKey] = useState(0);

    const detailRequest = useRef(0);

    // ============================================
    // CARREGAR HISTÓRICO
    // ============================================

    useEffect(() => {

        let active = true;

        async function loadHistory() {

            setLoading(true);
            setError("");

            const token = getToken();

            if (!token) {
                clearSession();
                return;
            }

            try {

                const data = await getConversations(token);

                if (
                    !active ||
                    getToken() !== token
                ) {
                    return;
                }

                if (!Array.isArray(data.conversations)) {

                    throw new Error(
                        "O servidor devolveu um histórico inválido."
                    );

                }

                const sorted = [...data.conversations]
                    .sort((a, b) => {

                        const dateA =
                            Date.parse(a.started_at) || 0;

                        const dateB =
                            Date.parse(b.started_at) || 0;

                        return dateB - dateA;

                    });

                setHistory(sorted);

                // Obter os nomes dos cenários.

                try {

                    const scenarioData =
                        await getScenarios(token);

                    if (
                        active &&
                        getToken() === token &&
                        Array.isArray(scenarioData.scenarios)
                    ) {

                        setScenarios(
                            scenarioData.scenarios
                        );

                    }

                } catch (err) {

                    if (
                        active &&
                        getToken() === token &&
                        err.status === 401
                    ) {
                        clearSession();
                    }

                }

            } catch (err) {

                if (
                    !active ||
                    getToken() !== token
                ) {
                    return;
                }

                if (err.status === 401) {

                    clearSession();

                    return;

                }

                setError(
                    err.status === 404 ||
                    err.status === 501
                        ? "O histórico de conversas ainda não está disponível no servidor."
                        : err.message ||
                            "Não foi possível carregar o histórico."
                );

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        }

        loadHistory();

        return () => {

            active = false;

            // Invalidar pedidos de detalhes pendentes.

            detailRequest.current += 1;

        };

    }, [reloadKey]);

    // ============================================
    // OBTER NOME DO CENÁRIO
    // ============================================

    function getScenarioName(conversation) {

        return (

            conversation.scenario_name ??

            scenarios.find(
                (item) =>
                    String(item.id) ===
                    String(conversation.scenario_id)
            )?.name ??

            `Cenário ${conversation.scenario_id ?? ""}`

        );

    }

    // ============================================
    // OBTER ESTILO DO INTERLOCUTOR
    // ============================================

    function getStyle(conversation) {

        const key = STYLE_KEYS[
            conversation.style_id
        ];

        return STYLES[key] ?? null;

    }

    // ============================================
    // CARREGAR MENSAGENS E FEEDBACK
    // ============================================

    async function loadDetails(conversation) {

        const token = getToken();

        if (!token) {

            clearSession();

            return;

        }

        const requestId = ++detailRequest.current;

        const id = conversation.id;

        setDetailLoading(true);
        setDetailError("");

        function isCurrent() {

            return (
                detailRequest.current === requestId &&
                getToken() === token
            );

        }

        try {

            const messageData =
                await getConversationMessages(
                    id,
                    token
                );

            if (!isCurrent()) return;

            if (!Array.isArray(messageData.messages)) {

                throw new Error(
                    "O servidor devolveu mensagens inválidas."
                );

            }

            const messages = messageData.messages;

            setDetails((previous) => ({

                ...previous,

                [id]: {
                    messages,
                    feedback: null
                }

            }));

            // Conversas concluídas possuem feedback,
            // quando este já tiver sido gerado.

            if (conversation.status === "completed") {

                try {

                    const feedbackData =
                        await getConversationFeedback(
                            id,
                            token
                        );

                    if (!isCurrent()) return;

                    setDetails((previous) => ({

                        ...previous,

                        [id]: {
                            messages,
                            feedback: feedbackData
                        }

                    }));

                } catch (err) {

                    if (!isCurrent()) return;

                    if (err.status === 401) {

                        clearSession();

                        return;

                    }

                    setDetailError(

                        err.status === 404
                            ? "O feedback deste treino ainda não está disponível."
                            : err.message ||
                                "Não foi possível carregar o feedback."

                    );

                }

            }

        } catch (err) {

            if (!isCurrent()) return;

            if (err.status === 401) {

                clearSession();

                return;

            }

            setDetailError(
                err.message ||
                "Não foi possível carregar a conversa."
            );

        } finally {

            if (isCurrent()) {

                setDetailLoading(false);

            }

        }

    }

    // ============================================
    // ABRIR OU FECHAR CONVERSA
    // ============================================

    function toggleConversation(conversation) {

        if (selectedId === conversation.id) {

            detailRequest.current += 1;

            setSelectedId(null);
            setDetailError("");
            setDetailLoading(false);

            return;

        }

        setSelectedId(conversation.id);

        loadDetails(conversation);

    }

    // ============================================
    // FILTROS E PESQUISA
    // ============================================

    const filteredHistory = history.filter(
        (conversation) => {

            const style = getStyle(conversation);

            const matchesFilter =

                filter === "todos" ||

                conversation.status === filter;

            const matchesSearch =

                normalize(
                    getScenarioName(conversation)
                ).includes(normalize(search)) ||

                normalize(style?.name)
                    .includes(normalize(search));

            return matchesFilter && matchesSearch;

        }
    );

    const completedCount = history.filter(
        (conversation) =>
            conversation.status === "completed"
    ).length;

    const activeCount = history.filter(
        (conversation) =>
            conversation.status === "active"
    ).length;

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div>

            <PageHead

                eyebrow="Histórico"

                title="As tuas conversas"

                text="Revê os teus treinos, consulta as conversas anteriores e acompanha o teu desempenho."

            />

            {/* CARREGAMENTO */}

            {loading ? (

                <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">

                    <LoaderCircle className="size-8 animate-spin text-primary" />

                    <p className="text-sm text-muted-foreground">

                        A carregar o teu histórico…

                    </p>

                </div>

            ) : error ? (

                /* ERRO AO CARREGAR HISTÓRICO */

                <div className="rounded-3xl bg-card p-10 text-center shadow-soft">

                    <AlertCircle className="mx-auto size-10 text-chroma-red" />

                    <h2 className="mt-5 text-2xl">

                        Não foi possível carregar o histórico

                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-muted-foreground">

                        {error}

                    </p>

                    <Btn
                        type="button"
                        className="mt-6"
                        onClick={() =>
                            setReloadKey(
                                (previous) => previous + 1
                            )
                        }
                    >

                        Tentar novamente

                    </Btn>

                </div>

            ) : history.length === 0 ? (

                /* HISTÓRICO VAZIO */

                <div className="rounded-3xl bg-card p-10 text-center shadow-soft md:p-16">

                    <div className="mx-auto grid size-16 place-items-center rounded-full bg-muted">

                        <MessageCircle className="size-7 text-muted-foreground" />

                    </div>

                    <h2 className="mt-6 text-2xl">

                        Ainda não tens conversas

                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-muted-foreground">

                        As tuas conversas e os resultados
                        dos teus treinos vão aparecer aqui
                        assim que realizares o teu primeiro
                        treino de comunicação.

                    </p>

                    <div className="mt-8">

                        <Link
                            to="/treinar"
                            className={btnClass("dark")}
                        >

                            Começar o primeiro treino

                        </Link>

                    </div>

                </div>

            ) : (

                <>

                    {/* RESUMO DO HISTÓRICO */}

                    <div className="mb-10 grid grid-cols-3 gap-3 md:gap-5">

                        {[
                            ["Conversas", history.length],
                            ["Concluídas", completedCount],
                            ["Em curso", activeCount]
                        ].map(([label, value]) => (

                            <div
                                key={label}
                                className="rounded-2xl bg-card p-4 shadow-soft md:p-6"
                            >

                                <p className="font-display text-3xl md:text-4xl">

                                    {value}

                                </p>

                                <p className="mt-2 text-xs text-muted-foreground md:text-sm">

                                    {label}

                                </p>

                            </div>

                        ))}

                    </div>

                    {/* PESQUISA */}

                    <div className="mb-5 flex items-center gap-3 rounded-2xl border border-border/70 bg-card px-5 py-3">

                        <Search className="size-5 shrink-0 text-muted-foreground" />

                        <input

                            type="search"

                            value={search}

                            aria-label="Pesquisar conversas"

                            placeholder="Pesquisar por cenário ou interlocutor..."

                            onChange={(e) =>
                                setSearch(e.target.value)
                            }

                            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"

                        />

                    </div>

                    {/* FILTROS */}

                    <div className="mb-8 flex flex-wrap gap-2">

                        {[
                            ["todos", "Todas"],
                            ["completed", "Concluídas"],
                            ["active", "Em curso"]
                        ].map(([key, label]) => (

                            <button

                                key={key}

                                type="button"

                                aria-pressed={filter === key}

                                onClick={() =>
                                    setFilter(key)
                                }

                                className={`rounded-full px-4 py-2 text-sm transition ${
                                    filter === key
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-accent"
                                }`}

                            >

                                {label}

                            </button>

                        ))}

                    </div>

                    {/* LISTA DE CONVERSAS */}

                    {filteredHistory.length ? (

                        <div className="space-y-4">

                            {filteredHistory.map((conversation) => {

                                const id = conversation.id;

                                const style =
                                    getStyle(conversation);

                                const isOpen =
                                    selectedId === id;

                                const isCompleted =
                                    conversation.status === "completed";

                                const detail = details[id];

                                const duration =
                                    getDuration(conversation);

                                const score =

                                    detail?.feedback?.score ??

                                    conversation.score ??

                                    null;

                                return (

                                    <article

                                        key={id}

                                        className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft"

                                    >

                                        {/* CABEÇALHO DA CONVERSA */}

                                        <button

                                            type="button"

                                            aria-expanded={isOpen}

                                            onClick={() =>
                                                toggleConversation(
                                                    conversation
                                                )
                                            }

                                            className="group grid w-full items-center gap-4 p-6 text-left md:grid-cols-[1fr_auto_auto_auto]"

                                        >

                                            <div className="flex items-center gap-4">

                                                <span

                                                    className="size-11 shrink-0 rounded-full transition group-hover:scale-105"

                                                    style={{
                                                        background:
                                                            style?.color ??
                                                            "var(--ink, #291F1F)"
                                                    }}

                                                />

                                                <div className="min-w-0">

                                                    <h3 className="font-display text-xl">

                                                        {getScenarioName(
                                                            conversation
                                                        )}

                                                    </h3>

                                                    <p className="mt-1 text-sm text-muted-foreground">

                                                        Interlocutor{" "}

                                                        {style?.name ??
                                                            "Desconhecido"}

                                                    </p>

                                                    <p className="mt-2 text-xs text-muted-foreground">

                                                        {formatDate(
                                                            conversation.started_at
                                                        )}

                                                        {duration !== null &&
                                                            ` · ${duration} min`}

                                                    </p>

                                                </div>

                                            </div>

                                            {/* ESTADO */}

                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">

                                                {isCompleted ? (

                                                    <>

                                                        <CheckCircle2 className="size-4 text-chroma-green" />

                                                        Concluída

                                                    </>

                                                ) : (

                                                    <>

                                                        <Clock className="size-4" />

                                                        {conversation.status === "active"
                                                            ? "Em curso"
                                                            : "Estado desconhecido"}

                                                    </>

                                                )}

                                            </div>

                                            {/* PONTUAÇÃO */}

                                            <span className="font-display text-2xl">

                                                {formatScore(score)}

                                                <span className="text-sm text-muted-foreground">

                                                    /100

                                                </span>

                                            </span>

                                            {/* ABRIR CONVERSA */}

                                            {isOpen ? (

                                                <ChevronUp className="size-5 text-muted-foreground" />

                                            ) : (

                                                <ChevronDown className="size-5 text-muted-foreground" />

                                            )}

                                        </button>

                                        {/* DETALHES DA CONVERSA */}

                                        {isOpen && (

                                            <div className="animate-rise border-t border-border/70 p-6 md:p-8">

                                                <Eyebrow>

                                                    Conversa

                                                </Eyebrow>

                                                {detail?.messages && (

                                                    <p className="mt-2 text-xs text-muted-foreground">

                                                        {detail.messages.length} mensagens

                                                    </p>

                                                )}

                                                {/* CARREGAMENTO */}

                                                {detailLoading && (

                                                    <div className="mt-5 flex items-center gap-3 text-sm text-muted-foreground">

                                                        <LoaderCircle className="size-5 animate-spin" />

                                                        A carregar detalhes…

                                                    </div>

                                                )}

                                                {/* MENSAGENS */}

                                                {detail?.messages?.length > 0 ? (

                                                    <div className="mt-6 max-h-[450px] space-y-4 overflow-y-auto rounded-2xl bg-background p-4 md:p-6">

                                                        {detail.messages.map(
                                                            (message, index) => {

                                                                const isUser =
                                                                    message.sender === "USER";

                                                                return (

                                                                    <div

                                                                        key={message.id ?? index}

                                                                        className={`w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm ${
                                                                            isUser
                                                                                ? "ml-auto rounded-br-sm bg-primary text-primary-foreground"
                                                                                : "rounded-bl-sm bg-muted"
                                                                        }`}

                                                                    >

                                                                        <p className="mb-1 text-xs font-semibold opacity-60">

                                                                            {isUser
                                                                                ? "Tu"
                                                                                : `Interlocutor ${style?.name ?? ""}`}

                                                                        </p>

                                                                        {message.content}

                                                                        <p className="mt-2 text-right text-xs opacity-50">

                                                                            {formatTime(
                                                                                message.created_at
                                                                            )}

                                                                        </p>

                                                                    </div>

                                                                );

                                                            }
                                                        )}

                                                    </div>

                                                ) : !detailLoading &&
                                                    detail?.messages ? (

                                                    <p className="mt-6 text-sm text-muted-foreground">

                                                        Esta conversa ainda não possui mensagens.

                                                    </p>

                                                ) : null}

                                                {/* ERROS DOS DETALHES */}

                                                {detailError && (

                                                    <div
                                                        role="alert"
                                                        className="mt-5 rounded-xl border border-border/70 p-4"
                                                    >

                                                        <p className="text-sm text-muted-foreground">

                                                            {detailError}

                                                        </p>

                                                        <button

                                                            type="button"

                                                            disabled={detailLoading}

                                                            onClick={() =>
                                                                loadDetails(
                                                                    conversation
                                                                )
                                                            }

                                                            className="mt-3 text-sm font-semibold underline"

                                                        >

                                                            Tentar novamente

                                                        </button>

                                                    </div>

                                                )}

                                                {/* FEEDBACK PERSONALIZADO */}

                                                {isCompleted &&
                                                    detail?.feedback && (

                                                        <FeedbackPanel

                                                            feedback={
                                                                detail.feedback
                                                            }

                                                            color={
                                                                style?.color ??
                                                                "var(--ink, #291F1F)"
                                                            }

                                                        />

                                                    )}

                                                {/* CONVERSA NÃO CONCLUÍDA */}

                                                {!isCompleted && (

                                                    <p className="mt-6 text-sm text-muted-foreground">

                                                        Este treino ainda não foi concluído.
                                                        O feedback será disponibilizado
                                                        após a sua conclusão.

                                                    </p>

                                                )}

                                            </div>

                                        )}

                                    </article>

                                );

                            })}

                        </div>

                    ) : (

                        /* PESQUISA SEM RESULTADOS */

                        <div className="rounded-3xl bg-card p-10 text-center shadow-soft">

                            <Search className="mx-auto size-8 text-muted-foreground" />

                            <h2 className="mt-4 text-2xl">

                                Nenhuma conversa encontrada

                            </h2>

                            <p className="mt-3 text-muted-foreground">

                                Experimenta alterar os filtros
                                ou pesquisar outro cenário.

                            </p>

                            <button

                                type="button"

                                onClick={() => {

                                    setFilter("todos");
                                    setSearch("");

                                }}

                                className="mt-5 text-sm font-semibold underline"

                            >

                                Limpar filtros

                            </button>

                        </div>

                    )}

                    {/* INICIAR NOVO TREINO */}

                    <div className="mt-10">

                        <Link
                            to="/treinar"
                            className={btnClass("dark")}
                        >

                            Iniciar novo treino

                            <ArrowUpRight className="ml-2 size-4" />

                        </Link>

                    </div>

                </>

            )}

        </div>

    );

}

export default History;
