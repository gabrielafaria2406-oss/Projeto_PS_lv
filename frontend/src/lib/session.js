
import {
    useEffect,
    useState,
    createContext,
    useContext
} from "react";

import { ZERO_SCORES } from "./chroma";

import {
    getCurrentUser,
    getLatestQuizResult,
    getQuizHistory,
    getDashboard
} from "./api";

// ============================================
// CONFIGURAÇÃO DA SESSÃO
// ============================================

const KEY = "chroma_auth_session";

const listeners = new Set();

let validationRequest = null;

// ============================================
// DADOS INICIAIS DO UTILIZADOR
// ============================================

function createUserData(user) {

    return {
        ...user,

        scores: { ...ZERO_SCORES },

        profile: null,
        identifiedStyles: [],
        quizResult: null,

        progress: 0,

        trainings: null,
        conversations: null,
        minutes: null,
        averageScore: null,
        growth: null,

        history: [],
        quizHistory: [],

        dataStatus: {
            quiz: "pending",
            dashboard: "pending",
            quizHistory: "pending"
        },

        prefs: {
            lembretes: true,
            dicas: true,
            newsletter: false
        }
    };

}

// ============================================
// OBTER SESSÃO
// ============================================

export function getSession() {

    try {

        const raw = sessionStorage.getItem(KEY);

        if (!raw) return null;

        const session = JSON.parse(raw);

        if (
            !session?.token ||
            !session?.user?.id
        ) {
            return null;
        }

        return session;

    } catch {

        return null;

    }

}

// ============================================
// OBTER UTILIZADOR E TOKEN
// ============================================

export function getUser() {

    return getSession()?.user ?? null;

}

export function getToken() {

    return getSession()?.token ?? null;

}

// ============================================
// NOTIFICAR ALTERAÇÕES
// ============================================

function notifyListeners() {

    listeners.forEach(
        (listener) => listener()
    );

}

// ============================================
// GUARDAR SESSÃO
// ============================================

function saveSession(session) {

    if (session) {

        sessionStorage.setItem(
            KEY,
            JSON.stringify(session)
        );

    } else {

        sessionStorage.removeItem(KEY);

    }

    notifyListeners();

}

// ============================================
// ATUALIZAR DADOS DO UTILIZADOR
// ============================================

export function setUser(user) {

    if (!user) {

        saveSession(null);

        return;

    }

    const session = getSession();

    if (!session) return;

    saveSession({
        ...session,

        user: {
            ...session.user,
            ...user
        }
    });

}

// ============================================
// INICIAR SESSÃO
// ============================================

export function signIn(loginResponse) {

    const { access_token, user } = loginResponse;

    if (!access_token || !user?.id) {

        throw new Error(
            "O servidor devolveu uma sessão inválida."
        );

    }

    const userData = createUserData(user);

    saveSession({

        token: access_token,

        user: userData

    });

    return userData;

}

// ============================================
// TERMINAR SESSÃO LOCAL
// ============================================

export function clearSession() {

    validationRequest = null;

    saveSession(null);

}

// ============================================
// NORMALIZAR VALORES NUMÉRICOS
// ============================================

function numericOrNull(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {
        return null;
    }

    const number = Number(value);

    return Number.isFinite(number)
        ? number
        : null;

}

// ============================================
// CONVERTER RESULTADOS DO BACKEND
// ============================================

export function normalizeQuizResult(result) {

    if (!result?.profile) {

        return {
            scores: { ...ZERO_SCORES },
            profile: null,
            identifiedStyles: [],
            quizResult: null
        };

    }

    const percentages =
        result.percentages ?? {};

    return {

        scores: {

            vermelho:
                numericOrNull(percentages.Vermelho) ?? 0,

            amarelo:
                numericOrNull(percentages.Amarelo) ?? 0,

            verde:
                numericOrNull(percentages.Verde) ?? 0,

            azul:
                numericOrNull(percentages.Azul) ?? 0

        },

        profile: result.profile,

        identifiedStyles:
            Array.isArray(result.identified_styles)
                ? result.identified_styles
                : [],

        quizResult: result

    };

}

// ============================================
// ATUALIZAR RESULTADO DO QUIZ
// ============================================

export function applyQuizResult(result) {

    const user = getUser();

    if (!user) return;

    setUser({

        ...normalizeQuizResult(result),

        dataStatus: {
            ...user.dataStatus,
            quiz: "available"
        }

    });

}

// ============================================
// RECUPERAR DADOS DO UTILIZADOR
// ============================================

export async function refreshUserData() {

    const session = getSession();

    if (!session) return null;

    const token = session.token;

    const originalResult =
        session.user.quizResult ?? null;

    // Pedir os dados em simultâneo.
    // A falha de um endpoint não impede
    // o funcionamento dos restantes.

    const [
        quizResponse,
        dashboardResponse,
        historyResponse
    ] = await Promise.allSettled([

        getLatestQuizResult(token),

        getDashboard(token),

        getQuizHistory(token)

    ]);

    // Impedir que pedidos antigos alterem
    // uma sessão que entretanto terminou.

    if (getToken() !== token) {

        return getUser();

    }

    // ========================================
    // VERIFICAR VALIDADE DO TOKEN
    // ========================================

    const unauthorized = [

        quizResponse,

        dashboardResponse,

        historyResponse

    ].some(
        (response) =>
            response.status === "rejected" &&
            response.reason?.status === 401
    );

    if (unauthorized) {

        clearSession();

        return null;

    }

    const currentUser = getUser();

    if (!currentUser) return null;

    const updates = {};

    const dataStatus = {
        ...currentUser.dataStatus
    };

    // ========================================
    // ESTATÍSTICAS DO DASHBOARD
    // ========================================

    let dashboardResult;

    if (
        dashboardResponse.status === "fulfilled" &&
        dashboardResponse.value &&
        typeof dashboardResponse.value === "object"
    ) {

        const dashboard =
            dashboardResponse.value;

        updates.trainings =
            numericOrNull(dashboard.trainings);

        updates.conversations =
            numericOrNull(dashboard.conversations);

        updates.minutes =
            numericOrNull(dashboard.minutes);

        updates.averageScore =
            numericOrNull(dashboard.average_score);

        updates.growth =
            numericOrNull(dashboard.growth);

        dataStatus.dashboard = "available";

        dashboardResult =
            dashboard.latest_quiz_result;

    } else {

        dataStatus.dashboard = "unavailable";

    }

    // ========================================
    // ÚLTIMO RESULTADO DO QUIZ
    // ========================================

    let latestResult;

    if (quizResponse.status === "fulfilled") {

        const response = quizResponse.value;

        // Aceitar o resultado diretamente ou
        // dentro de uma propriedade "result".

        latestResult =
            response &&
            Object.prototype.hasOwnProperty.call(
                response,
                "result"
            )
                ? response.result
                : response;

        if (
            latestResult === null ||
            latestResult?.profile
        ) {

            dataStatus.quiz = "available";

        } else {

            latestResult = undefined;

            dataStatus.quiz = "unavailable";

        }

    } else {

        dataStatus.quiz = "unavailable";

    }

    // Utilizar o resultado fornecido pelo dashboard
    // caso o endpoint /quiz/latest esteja indisponível.

    if (
        latestResult === undefined &&
        (
            dashboardResult === null ||
            dashboardResult?.profile
        )
    ) {

        latestResult = dashboardResult;

        dataStatus.quiz = "available";

    }

    // Não substituir um resultado mais recente
    // obtido enquanto os pedidos estavam em curso.

    const originalAttempt =
        originalResult?.attempt_id ?? null;

    const currentAttempt =
        currentUser.quizResult?.attempt_id ?? null;

    const resultChanged =
        originalAttempt !== currentAttempt;

    if (
        latestResult !== undefined &&
        !resultChanged
    ) {

        Object.assign(
            updates,
            normalizeQuizResult(latestResult)
        );

    }

    // ========================================
    // HISTÓRICO DE RESULTADOS DO QUIZ
    // ========================================

    if (
        historyResponse.status === "fulfilled" &&
        Array.isArray(
            historyResponse.value?.history
        )
    ) {

        updates.quizHistory =
            historyResponse.value.history;

        dataStatus.quizHistory = "available";

    } else {

        dataStatus.quizHistory = "unavailable";

    }

    // ========================================
    // GUARDAR INFORMAÇÕES ATUALIZADAS
    // ========================================

    updates.dataStatus = dataStatus;

    setUser(updates);

    return getUser();

}

// ============================================
// VALIDAR SESSÃO COM O BACKEND
// ============================================

async function performValidation(session) {

    try {

        const response = await getCurrentUser(
            session.token
        );

        const serverUser =
            response?.user ?? response;

        if (getToken() !== session.token) {

            return getUser();

        }

        if (
            !serverUser?.id ||
            String(serverUser.id) !==
            String(session.user.id)
        ) {

            clearSession();

            return null;

        }

        const currentUser = getUser();

        const updatedUser = {
            ...currentUser,
            ...serverUser
        };

        // Guardar o utilizador validado.

        saveSession({
            token: session.token,
            user: updatedUser
        });

        return updatedUser;

    } catch (error) {

        if (getToken() !== session.token) {

            return getUser();

        }

        if (
            error.status === 401 ||
            error.status === 403
        ) {

            clearSession();

            return null;

        }

        throw error;

    }

}

// ============================================
// EVITAR VALIDAÇÕES DUPLICADAS
// ============================================

export async function validateSession() {

    const session = getSession();

    if (!session) {

        return null;

    }

    if (
        validationRequest?.token === session.token
    ) {

        return validationRequest.promise;

    }

    const promise =
        performValidation(session);

    validationRequest = {
        token: session.token,
        promise
    };

    try {

        return await promise;

    } finally {

        if (
            validationRequest?.promise === promise
        ) {

            validationRequest = null;

        }

    }

}

// ============================================
// HOOK DE SESSÃO
// ============================================

export function useSession() {

    const [state, setState] = useState({

        ready: false,

        user: null,

        error: null

    });

    useEffect(() => {

        let active = true;

        let initialized = false;

        const sync = () => {

            if (!active || !initialized) return;

            setState({

                ready: true,

                user: getUser(),

                error: null

            });

        };

        listeners.add(sync);

        async function initialize() {

            try {

                const user =
                    await validateSession();

                if (!active) return;

                if (user) {

                    // Recuperar o perfil e as estatísticas.
                    // Endpoints opcionais não bloqueiam
                    // a autenticação se estiverem indisponíveis.

                    await refreshUserData();

                }

                if (!active) return;

                initialized = true;

                setState({

                    ready: true,

                    user: getUser(),

                    error: null

                });

            } catch (error) {

                if (!active) return;

                initialized = true;

                setState({

                    ready: true,

                    user: null,

                    error: error.message

                });

            }

        }

        initialize();

        return () => {

            active = false;

            listeners.delete(sync);

        };

    }, []);

    return state;

}

// ============================================
// CONTEXTO DO UTILIZADOR
// ============================================

export const UserContext = createContext(null);

export function useUser() {

    const user = useContext(UserContext);

    if (!user) {

        throw new Error(
            "useUser must be used inside the private layout"
        );

    }

    return user;

}
