
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import {
    ArrowLeft,
    LoaderCircle,
    AlertCircle
} from "lucide-react";

import {
    Eyebrow,
    Btn
} from "@/components/chroma/ui";

import {
    getQuizQuestions,
    startQuiz,
    saveQuizAnswer,
    finishQuiz
} from "@/lib/api";

import {
    getUser,
    getToken,
    setUser,
    clearSession
} from "@/lib/session";

import { ZERO_SCORES } from "@/lib/chroma";

function Quiz() {

    const nav = useNavigate();

    // ============================================
    // ESTADOS DO QUIZ
    // ============================================

    const [questions, setQuestions] = useState([]);
    const [attemptId, setAttemptId] = useState(null);

    const [i, setI] = useState(0);
    const [answers, setAnswers] = useState({});

    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [finishing, setFinishing] = useState(false);

    const [error, setError] = useState("");

    const [reloadKey, setReloadKey] = useState(0);

    const initializationRef = useRef(null);
    const submittingRef = useRef(false);

    // ============================================
    // TRATAMENTO DE ERROS
    // ============================================

    function handleError(error) {

        if (
            error.status === 401 ||
            error.status === 403
        ) {

            clearSession();

            nav({
                to: "/login",
                replace: true
            });

            return;
        }

        setError(
            error.message ||
            "Ocorreu um erro durante o quiz."
        );
    }

    // ============================================
    // CARREGAR PERGUNTAS E INICIAR TENTATIVA
    // ============================================

    useEffect(() => {

        let active = true;

        async function initialize() {

            setLoading(true);
            setError("");

            const token = getToken();

            if (!token) {

                nav({
                    to: "/login",
                    replace: true
                });

                return;
            }

            try {

                // Evitar criar duas tentativas devido
                // à execução repetida de efeitos em
                // modo de desenvolvimento do React.

                if (!initializationRef.current) {

                    initializationRef.current = (
                        async () => {

                            // Obter perguntas do MySQL

                            const questionResponse =
                                await getQuizQuestions(token);

                            const receivedQuestions =
                                questionResponse.questions;

                            if (
                                !Array.isArray(receivedQuestions) ||
                                receivedQuestions.length === 0
                            ) {

                                throw new Error(
                                    "Não foram encontradas perguntas para o quiz."
                                );
                            }

                            const invalidQuestion =
                                receivedQuestions.some(
                                    (question) =>
                                        !Array.isArray(question.options) ||
                                        question.options.length !== 4
                                );

                            if (invalidQuestion) {

                                throw new Error(
                                    "Existem perguntas com opções de resposta inválidas."
                                );
                            }

                            // Criar tentativa na base de dados

                            const attempt =
                                await startQuiz(token);

                            if (!attempt.attempt_id) {

                                throw new Error(
                                    "Não foi possível iniciar a tentativa."
                                );
                            }

                            if (
                                receivedQuestions.length !==
                                attempt.total_questions
                            ) {

                                throw new Error(
                                    "O número de perguntas não corresponde ao esperado pelo servidor."
                                );
                            }

                            return {
                                questions: receivedQuestions,
                                attemptId: attempt.attempt_id
                            };

                        }
                    )();
                }

                const data =
                    await initializationRef.current;

                if (!active) return;

                if (getToken() !== token) return;

                setQuestions(data.questions);
                setAttemptId(data.attemptId);

            } catch (error) {

                if (!active) return;

                handleError(error);

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        }

        initialize();

        return () => {
            active = false;
        };

    }, [reloadKey, nav]);

    // ============================================
    // FINALIZAR QUIZ
    // ============================================

    async function completeQuiz(token) {

        setFinishing(true);

        try {

            // O backend calcula e guarda o resultado

            const result = await finishQuiz(
                attemptId,
                token
            );

            if (getToken() !== token) return;

            // Converter as cores recebidas do backend
            // para as chaves utilizadas no frontend.

            const scores = {
                ...ZERO_SCORES,

                vermelho: Number(
                    result.percentages?.Vermelho ?? 0
                ),

                amarelo: Number(
                    result.percentages?.Amarelo ?? 0
                ),

                verde: Number(
                    result.percentages?.Verde ?? 0
                ),

                azul: Number(
                    result.percentages?.Azul ?? 0
                )
            };

            const user = getUser();

            if (user) {

                // Guardar temporariamente os dados
                // recebidos do backend na sessão.

                setUser({

                    ...user,

                    scores,

                    profile: result.profile ?? null,

                    identifiedStyles:
                        result.identified_styles ?? [],

                    quizResult: result

                });
            }

            nav({
                to: "/resultados",
                replace: true
            });

        } finally {

            setFinishing(false);

        }
    }

    // ============================================
    // GUARDAR RESPOSTA
    // ============================================

    async function pick(optionId) {

        if (
            submittingRef.current ||
            busy ||
            finishing ||
            !attemptId
        ) {
            return;
        }

        const token = getToken();
        const question = questions[i];

        if (!token || !question) return;

        submittingRef.current = true;

        setBusy(true);
        setError("");

        try {

            // Enviar os identificadores da resposta
            // selecionada para o backend.

            await saveQuizAnswer(

                attemptId,

                question.id,

                optionId,

                token

            );

            if (getToken() !== token) return;

            setAnswers((previous) => ({

                ...previous,

                [question.id]: optionId

            }));

            // Avançar para a pergunta seguinte

            if (i + 1 < questions.length) {

                setI((previous) => previous + 1);

            } else {

                // Última pergunta: terminar o quiz

                await completeQuiz(token);

            }

        } catch (error) {

            handleError(error);

        } finally {

            submittingRef.current = false;

            setBusy(false);

        }
    }

    // ============================================
    // TENTAR NOVAMENTE O CARREGAMENTO
    // ============================================

    function retry() {

        initializationRef.current = null;

        setQuestions([]);
        setAttemptId(null);
        setAnswers({});
        setI(0);
        setError("");

        setReloadKey((previous) => previous + 1);

    }

    // ============================================
    // ESTADO DE CARREGAMENTO
    // ============================================

    if (loading) {

        return (

            <div className="flex min-h-[50vh] items-center justify-center">

                <div className="flex flex-col items-center gap-4">

                    <LoaderCircle
                        className="size-8 animate-spin text-primary"
                    />

                    <p className="text-sm text-muted-foreground">

                        A carregar as perguntas…

                    </p>

                </div>

            </div>

        );
    }

    // ============================================
    // ERRO AO INICIAR O QUIZ
    // ============================================

    if (error && !questions.length) {

        return (

            <div className="mx-auto max-w-md rounded-3xl border bg-card p-8 text-center shadow-soft">

                <AlertCircle
                    className="mx-auto mb-4 size-10 text-chroma-red"
                />

                <h1 className="text-2xl font-semibold">

                    Não foi possível iniciar o quiz

                </h1>

                <p className="mt-3 text-sm text-muted-foreground">

                    {error}

                </p>

                <Btn
                    className="mt-6 w-full"
                    onClick={retry}
                >

                    Tentar novamente

                </Btn>

                <Btn
                    variant="ghost"
                    className="mt-3 w-full"
                    onClick={() => nav({ to: "/inicio" })}
                >

                    Voltar ao início

                </Btn>

            </div>

        );
    }

    // ============================================
    // PERGUNTA ATUAL
    // ============================================

    const q = questions[i];

    if (!q) return null;

    const progress =
        (Object.keys(answers).length / questions.length) * 100;

    // ============================================
    // INTERFACE DO QUIZ
    // ============================================

    return (

        <div className="mx-auto max-w-2xl">

            {/* CABEÇALHO */}

            <div className="flex items-center justify-between">

                <Eyebrow>

                    Pergunta {i + 1} de {questions.length}

                </Eyebrow>

                {i > 0 && (

                    <button

                        type="button"

                        disabled={busy || finishing}

                        onClick={() => setI((previous) => previous - 1)}

                        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground disabled:opacity-50"

                    >

                        <ArrowLeft className="size-4" />

                        Anterior

                    </button>

                )}

            </div>

            {/* BARRA DE PROGRESSO */}

            <div className="mt-3 h-1 rounded-full bg-muted">

                <div

                    className="h-full rounded-full bg-primary transition-all duration-500"

                    style={{
                        width: `${progress}%`
                    }}

                />

            </div>

            {/* TEXTO DA PERGUNTA */}

            <h1
                key={q.id}
                className="animate-rise mt-12 text-3xl leading-snug md:text-4xl"
            >

                {q.question_text}

            </h1>

            {/* MENSAGEM DE ERRO */}

            {error && (

                <div
                    role="alert"
                    className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >

                    {error}

                </div>

            )}

            {/* OPÇÕES DE RESPOSTA */}

            <div
                key={`options-${q.id}`}
                className="animate-rise mt-10 space-y-3"
            >

                {q.options.map((option, n) => (

                    <button

                        key={option.id}

                        type="button"

                        disabled={busy || finishing}

                        onClick={() => pick(option.id)}

                        className={`group flex w-full items-center gap-4 rounded-2xl border bg-card px-5 py-4 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-soft disabled:cursor-not-allowed disabled:opacity-60 ${
                            answers[q.id] === option.id
                                ? "border-foreground"
                                : "border-transparent"
                        }`}

                    >

                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-sm font-semibold">

                            {String.fromCharCode(65 + n)}

                        </span>

                        <span>

                            {option.option_text}

                        </span>

                    </button>

                ))}

            </div>

            {/* ESTADO DE ENVIO */}

            {(busy || finishing) && (

                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">

                    <LoaderCircle
                        className="size-4 animate-spin"
                    />

                    {finishing

                        ? "A calcular o teu perfil…"

                        : "A guardar resposta…"

                    }

                </div>

            )}

        </div>

    );
}

export default Quiz;
