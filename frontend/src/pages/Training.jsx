
import { useEffect, useRef, useState } from "react";

import {
    Send,
    LoaderCircle,
    MessageCircle,
    CheckCircle2,
    RotateCcw,
    AlertCircle
} from "lucide-react";

import { Btn, Eyebrow } from "@/components/chroma/ui";
import { STYLES, STYLE_ORDER } from "@/lib/chroma";

import {
    getToken,
    clearSession,
    refreshUserData
} from "@/lib/session";

import {
    getScenarios,
    createConversation,
    getConversationMessages,
    sendConversationMessage,
    finishConversation,
    getConversationFeedback
} from "@/lib/api";

// ============================================
// IDENTIFICADORES DOS ESTILOS NA BASE DE DADOS
// ============================================

const STYLE_IDS = {
    vermelho: 1,
    amarelo: 2,
    verde: 3,
    azul: 4
};

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

function Train() {

    const [style, setStyle] = useState("vermelho");

    const [scenarios, setScenarios] = useState([]);
    const [scenarioId, setScenarioId] = useState(null);

    const [conversationId, setConversationId] = useState(null);

    const [msgs, setMsgs] = useState([]);
    const [text, setText] = useState("");

    const [loading, setLoading] = useState(true);
    const [starting, setStarting] = useState(false);
    const [busy, setBusy] = useState(false);
    const [finishing, setFinishing] = useState(false);
    const [completed, setCompleted] = useState(false);

    const [feedback, setFeedback] = useState(null);

    const [error, setError] = useState("");
    const [reloadKey, setReloadKey] = useState(0);

    const end = useRef(null);
    const operation = useRef(false);

    const scenario = scenarios.find(
        (item) => item.id === scenarioId
    );

    const locked =
        conversationId !== null ||
        starting ||
        completed;

    const working =
        starting || busy || finishing;

    // ============================================
    // TRATAMENTO DE ERROS
    // ============================================

    function handleError(err) {

        if (err.status === 401) {
            clearSession();
            return;
        }

        if (err.status === 404 || err.status === 501) {

            setError(
                "Esta funcionalidade ainda não está disponível no servidor."
            );

            return;
        }

        setError(
            err.message ||
            "Ocorreu um erro ao comunicar com o servidor."
        );
    }

    // ============================================
    // CARREGAR CENÁRIOS
    // ============================================

    useEffect(() => {

        let active = true;

        async function loadScenarios() {

            setLoading(true);
            setError("");

            const token = getToken();

            if (!token) {
                clearSession();
                return;
            }

            try {

                const data = await getScenarios(token);

                if (!active || getToken() !== token) {
                    return;
                }

                if (!Array.isArray(data.scenarios)) {
                    throw new Error(
                        "O servidor devolveu cenários inválidos."
                    );
                }

                setScenarios(data.scenarios);

                setScenarioId(
                    data.scenarios[0]?.id ?? null
                );

            } catch (err) {

                if (active && getToken() === token) {
                    handleError(err);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        }

        loadScenarios();

        return () => {
            active = false;
        };

    }, [reloadKey]);

    // ============================================
    // SCROLL AUTOMÁTICO DO CHAT
    // ============================================

    useEffect(() => {

        end.current?.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    }, [msgs, busy]);

    // ============================================
    // INICIAR CONVERSA
    // ============================================

    async function startConversation() {

        if (
            operation.current ||
            !scenarioId ||
            conversationId
        ) {
            return;
        }

        const token = getToken();

        if (!token) {
            clearSession();
            return;
        }

        operation.current = true;

        setStarting(true);
        setError("");
        setFeedback(null);
        setCompleted(false);
        setMsgs([]);

        try {

            const data = await createConversation(
                scenarioId,
                STYLE_IDS[style],
                token
            );

            if (getToken() !== token) return;

            if (!data?.id) {
                throw new Error(
                    "Não foi possível iniciar a conversa."
                );
            }

            setConversationId(data.id);

            // Obter mensagens iniciais, caso existam.

            const messageData =
                await getConversationMessages(
                    data.id,
                    token
                );

            if (getToken() !== token) return;

            if (!Array.isArray(messageData.messages)) {
                throw new Error(
                    "O servidor devolveu mensagens inválidas."
                );
            }

            setMsgs(messageData.messages);

        } catch (err) {

            handleError(err);

        } finally {

            operation.current = false;
            setStarting(false);

        }
    }

    // ============================================
    // ENVIAR MENSAGEM
    // ============================================

    async function send(e) {

        e.preventDefault();

        if (
            operation.current ||
            !text.trim() ||
            !conversationId ||
            completed
        ) {
            return;
        }

        const token = getToken();

        if (!token) {
            clearSession();
            return;
        }

        const mine = text.trim();

        operation.current = true;

        setText("");
        setBusy(true);
        setError("");

        // Mostrar temporariamente a mensagem enviada.

        const pendingMessage = {
            id: `pending-${Date.now()}`,
            sender: "USER",
            content: mine,
            pending: true
        };

        setMsgs((previous) => [
            ...previous,
            pendingMessage
        ]);

        try {

            const data = await sendConversationMessage(
                conversationId,
                mine,
                token
            );

            if (getToken() !== token) return;

            if (!data?.user_message || !data?.reply) {
                throw new Error(
                    "O servidor devolveu uma resposta inválida."
                );
            }

            // Substituir a mensagem temporária
            // pelas mensagens guardadas no backend.

            setMsgs((previous) => [
                ...previous.filter(
                    (message) =>
                        message.id !== pendingMessage.id
                ),
                data.user_message,
                data.reply
            ]);

        } catch (err) {

            setMsgs((previous) =>
                previous.filter(
                    (message) =>
                        message.id !== pendingMessage.id
                )
            );

            // Recuperar mensagens que possam ter sido
            // guardadas antes de ocorrer o erro.

            try {

                if (getToken() === token) {

                    const data =
                        await getConversationMessages(
                            conversationId,
                            token
                        );

                    if (Array.isArray(data.messages)) {
                        setMsgs(data.messages);
                    }

                }

            } catch {
                // Manter as mensagens conhecidas.
            }

            handleError(err);

        } finally {

            operation.current = false;
            setBusy(false);

        }
    }

    // ============================================
    // TERMINAR CONVERSA
    // ============================================

    async function finish() {

        if (
            operation.current ||
            !conversationId ||
            completed
        ) {
            return;
        }

        const token = getToken();

        if (!token) {
            clearSession();
            return;
        }

        operation.current = true;

        setFinishing(true);
        setError("");

        try {

            await finishConversation(
                conversationId,
                token
            );

            if (getToken() !== token) return;

            setCompleted(true);

            // Atualizar automaticamente as estatísticas
            // do utilizador após a conclusão do treino.

            refreshUserData().catch((err) => {

                console.warn(
                    "Não foi possível atualizar as estatísticas:",
                    err.message
                );

            });

            // Obter feedback personalizado.

            const data =
                await getConversationFeedback(
                    conversationId,
                    token
                );

            if (getToken() !== token) return;

            setFeedback(data);

        } catch (err) {

            handleError(err);

        } finally {

            operation.current = false;
            setFinishing(false);

        }
    }

    // ============================================
    // RECUPERAR FEEDBACK
    // ============================================

    async function retryFeedback() {

        if (
            operation.current ||
            !conversationId ||
            !completed
        ) {
            return;
        }

        const token = getToken();

        if (!token) {
            clearSession();
            return;
        }

        operation.current = true;

        setFinishing(true);
        setError("");

        try {

            const data =
                await getConversationFeedback(
                    conversationId,
                    token
                );

            if (getToken() === token) {
                setFeedback(data);
            }

        } catch (err) {

            handleError(err);

        } finally {

            operation.current = false;
            setFinishing(false);

        }
    }

    // ============================================
    // PREPARAR NOVO TREINO
    // ============================================

    function reset() {

        if (operation.current) return;

        setConversationId(null);
        setMsgs([]);
        setText("");
        setFeedback(null);
        setCompleted(false);
        setError("");

    }

    const userMessageCount = msgs.filter(
        (message) =>
            message.sender === "USER" &&
            !message.pending
    ).length;

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div>

            <div className="grid gap-10 lg:grid-cols-[280px_1fr]">

                {/* MENU LATERAL */}

                <aside className="animate-rise space-y-8">

                    <div>

                        <Eyebrow>Treino com IA</Eyebrow>

                        <h1 className="mt-2 text-4xl">
                            Treinar
                        </h1>

                        <p className="mt-3 text-sm text-muted-foreground">

                            Pratica a tua comunicação em
                            diferentes situações.

                        </p>

                    </div>

                    {/* ESCOLHER INTERLOCUTOR */}

                    <div>

                        <Eyebrow>Interlocutor</Eyebrow>

                        <div className="mt-3 grid grid-cols-2 gap-2">

                            {STYLE_ORDER.map((key) => (

                                <button

                                    key={key}
                                    type="button"

                                    disabled={locked}

                                    aria-pressed={style === key}

                                    onClick={() => setStyle(key)}

                                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition disabled:cursor-not-allowed ${
                                        style === key
                                            ? "bg-card font-semibold shadow-soft"
                                            : "hover:bg-accent disabled:opacity-50"
                                    }`}

                                >

                                    <span
                                        className={`size-2.5 rounded-full ${STYLES[key].bg}`}
                                    />

                                    {STYLES[key].name}

                                </button>

                            ))}

                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">

                            {STYLES[style].summary}

                        </p>

                    </div>

                    {/* ESCOLHER CENÁRIO */}

                    <div>

                        <Eyebrow>Cenário</Eyebrow>

                        {loading ? (

                            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">

                                <LoaderCircle className="size-4 animate-spin" />

                                A carregar cenários…

                            </div>

                        ) : scenarios.length ? (

                            <div className="mt-3 space-y-1">

                                {scenarios.map((item) => (

                                    <button

                                        key={item.id}

                                        type="button"

                                        disabled={locked}

                                        aria-pressed={scenarioId === item.id}

                                        onClick={() =>
                                            setScenarioId(item.id)
                                        }

                                        className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm transition disabled:cursor-not-allowed ${
                                            scenarioId === item.id
                                                ? "bg-card font-semibold shadow-soft"
                                                : "hover:bg-accent disabled:opacity-50"
                                        }`}

                                    >

                                        {item.name}

                                    </button>

                                ))}

                            </div>

                        ) : (

                            <div className="mt-3">

                                <p className="text-sm text-muted-foreground">

                                    Não existem cenários disponíveis.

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

                    </div>

                    {/* DESCRIÇÃO DO CENÁRIO */}

                    {scenario?.description && (

                        <div className="rounded-2xl bg-card p-5 shadow-soft">

                            <Eyebrow>Contexto</Eyebrow>

                            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">

                                {scenario.description}

                            </p>

                        </div>

                    )}

                    {/* INICIAR CONVERSA */}

                    {!conversationId && (

                        <Btn
                            type="button"
                            className="w-full"
                            disabled={
                                loading ||
                                starting ||
                                !scenarioId
                            }
                            onClick={startConversation}
                        >

                            {starting
                                ? "A iniciar…"
                                : "Iniciar treino"}

                        </Btn>

                    )}

                    {/* TERMINAR CONVERSA */}

                    {conversationId && !completed && (

                        <div>

                            <Btn
                                type="button"
                                variant="ghost"
                                className="w-full"
                                disabled={
                                    working ||
                                    userMessageCount === 0
                                }
                                onClick={finish}
                            >

                                {finishing
                                    ? "A terminar…"
                                    : "Terminar treino"}

                            </Btn>

                            <p className="mt-2 text-center text-xs text-muted-foreground">

                                Termina o treino para receberes
                                o teu feedback.

                            </p>

                        </div>

                    )}

                    {/* NOVO TREINO */}

                    {completed && (

                        <Btn
                            type="button"
                            className="w-full"
                            disabled={working}
                            onClick={reset}
                        >

                            <RotateCcw className="mr-2 size-4" />

                            Novo treino

                        </Btn>

                    )}

                </aside>

                {/* ÁREA DO CHAT */}

                <section className="flex h-[70vh] min-h-[480px] flex-col overflow-hidden rounded-3xl bg-card shadow-soft">

                    {/* CABEÇALHO DO CHAT */}

                    <div className="flex flex-wrap items-center gap-3 border-b border-border/60 px-6 py-4">

                        <span
                            className={`size-3 rounded-full ${STYLES[style].bg}`}
                        />

                        <span className="font-semibold">

                            {scenario?.name ?? "Novo treino"}

                        </span>

                        <span className="text-sm text-muted-foreground">

                            · {STYLES[style].tag}

                        </span>

                        {completed && (

                            <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">

                                <CheckCircle2 className="size-4 text-chroma-green" />

                                Concluído

                            </span>

                        )}

                    </div>

                    {/* MENSAGENS */}

                    <div
                        className="flex-1 space-y-3 overflow-y-auto p-6"
                        aria-live="polite"
                    >

                        {!conversationId && (

                            <div className="flex h-full flex-col items-center justify-center text-center">

                                <MessageCircle className="size-12 text-muted-foreground" />

                                <h2 className="mt-6 font-display text-3xl">

                                    A conversa começa aqui.

                                </h2>

                                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">

                                    Escolhe o estilo do interlocutor
                                    e um cenário para iniciares
                                    o teu treino de comunicação.

                                </p>

                            </div>

                        )}

                        {conversationId && !msgs.length && (

                            <p className="rounded-2xl bg-muted p-4 text-sm text-muted-foreground">

                                {starting
                                    ? "A preparar a conversa…"
                                    : "O treino foi iniciado. Escreve a tua primeira mensagem."}

                            </p>

                        )}

                        {msgs.map((message, index) => {

                            const isUser =
                                message.sender === "USER";

                            return (

                                <div

                                    key={message.id ?? index}

                                    className={`animate-rise w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm ${
                                        isUser
                                            ? "ml-auto rounded-br-sm bg-primary text-primary-foreground"
                                            : "rounded-bl-sm bg-muted"
                                    } ${message.pending ? "opacity-60" : ""}`}

                                >

                                    <p className="mb-1 text-xs font-semibold opacity-60">

                                        {isUser
                                            ? "Tu"
                                            : `Interlocutor ${STYLES[style].name}`}

                                    </p>

                                    {message.content}

                                </div>

                            );

                        })}

                        {busy && (

                            <div className="w-fit animate-pulse rounded-2xl bg-muted px-4 py-3 text-sm">

                                A responder…

                            </div>

                        )}

                        {finishing && (

                            <div className="flex items-center gap-2 text-sm text-muted-foreground">

                                <LoaderCircle className="size-4 animate-spin" />

                                A preparar o teu feedback…

                            </div>

                        )}

                        <div ref={end} />

                    </div>

                    {/* MENSAGENS DE ERRO */}

                    {error && (

                        <div
                            role="alert"
                            className="mx-4 mb-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >

                            <AlertCircle className="mt-0.5 size-4 shrink-0" />

                            <span>{error}</span>

                        </div>

                    )}

                    {/* FORMULÁRIO DO CHAT */}

                    <form
                        onSubmit={send}
                        className="flex gap-2 border-t border-border/60 p-4"
                    >

                        <input

                            value={text}

                            onChange={(e) =>
                                setText(e.target.value)
                            }

                            disabled={
                                !conversationId ||
                                completed ||
                                working
                            }

                            aria-label="Mensagem"

                            placeholder={
                                completed
                                    ? "Treino concluído"
                                    : conversationId
                                        ? "Escreve a tua resposta…"
                                        : "Inicia um treino para conversar…"
                            }

                            className="min-w-0 flex-1 rounded-full bg-muted px-5 py-3 text-sm outline-none focus:ring-1 focus:ring-ring disabled:opacity-60"

                        />

                        <Btn

                            type="submit"

                            disabled={
                                working ||
                                completed ||
                                !conversationId ||
                                !text.trim()
                            }

                            aria-label="Enviar"

                            className="px-4"

                        >

                            {busy
                                ? <LoaderCircle className="size-4 animate-spin" />
                                : <Send className="size-4" />
                            }

                        </Btn>

                    </form>

                </section>

            </div>

            {/* FEEDBACK PERSONALIZADO */}

            {completed && (

                <section className="animate-rise mt-12 rounded-3xl bg-card p-8 shadow-soft md:p-12">

                    <Eyebrow>Treino concluído</Eyebrow>

                    <h2 className="mt-3 font-display text-4xl">

                        O teu feedback

                    </h2>

                    {feedback ? (

                        <>

                            {/* PONTUAÇÃO */}

                            <div className="mt-8 flex flex-wrap items-center gap-6">

                                <div

                                    className="grid size-28 place-items-center rounded-full border-4"

                                    style={{
                                        borderColor: STYLES[style].color
                                    }}

                                >

                                    <div className="text-center">

                                        <p className="font-display text-4xl">

                                            {feedback.score != null
                                                ? Number(feedback.score).toLocaleString(
                                                    "pt-PT",
                                                    {
                                                        maximumFractionDigits: 2
                                                    }
                                                )
                                                : "—"}

                                        </p>

                                        <p className="text-xs text-muted-foreground">

                                            de 100

                                        </p>

                                    </div>

                                </div>

                                <div className="min-w-0 flex-1">

                                    <Eyebrow>Pontuação do treino</Eyebrow>

                                    <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-muted-foreground">

                                        {feedback.summary ??
                                            "Consulta os diferentes aspetos da tua comunicação."}

                                    </p>

                                </div>

                            </div>

                            {/* AVALIAÇÃO */}

                            <div className="mt-10 grid gap-5 md:grid-cols-2">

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
                                ].map(([title, content, color]) => (

                                    <article

                                        key={title}

                                        className="rounded-2xl border border-border/70 p-6"

                                    >

                                        <span

                                            className="block h-1 w-12 rounded-full"

                                            style={{
                                                background: color
                                            }}

                                        />

                                        <h3 className="mt-5 font-display text-xl">

                                            {title}

                                        </h3>

                                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">

                                            {content ??
                                                "Feedback ainda não disponível."}

                                        </p>

                                    </article>

                                ))}

                            </div>

                            <p className="mt-8 text-xs leading-relaxed text-muted-foreground">

                                O feedback é gerado automaticamente
                                por inteligência artificial e destina-se
                                a apoiar a aprendizagem. Não constitui
                                uma avaliação psicológica ou profissional.

                            </p>

                        </>

                    ) : (

                        <div className="mt-6">

                            <p className="text-muted-foreground">

                                {finishing
                                    ? "A gerar o feedback personalizado…"
                                    : "O treino foi concluído, mas o feedback ainda não está disponível."}

                            </p>

                            <Btn
                                type="button"
                                variant="ghost"
                                disabled={finishing}
                                onClick={retryFeedback}
                                className="mt-4"
                            >

                                Consultar feedback novamente

                            </Btn>

                        </div>

                    )}

                    <Btn
                        type="button"
                        className="mt-8"
                        disabled={working}
                        onClick={reset}
                    >

                        Iniciar outro treino

                    </Btn>

                </section>

            )}

        </div>

    );
}

export default Train;
