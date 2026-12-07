
import { STYLES } from "./chroma";

// ============================================
// CONFIGURAÇÃO DA API
// ============================================

export const API_URL = (
    import.meta.env.VITE_API_URL ??
    "http://127.0.0.1:8000/api"
).replace(/\/+$/, "");

// ============================================
// FUNÇÃO CENTRAL DE COMUNICAÇÃO COM A API
// ============================================

async function request(
    endpoint,
    { method = "GET", body, token } = {}
) {
    const headers = {
        Accept: "application/json",
    };

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            method,
            headers,
            body:
                body !== undefined
                    ? JSON.stringify(body)
                    : undefined,
        });
    } catch {
        throw new Error(
            "Não foi possível estabelecer ligação ao servidor."
        );
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        const detail = data?.detail;

        let message = "Ocorreu um erro ao comunicar com o servidor.";

        if (typeof detail === "string") {
            message = detail;
        } else if (Array.isArray(detail)) {
            message = detail
                .map((error) => error.msg)
                .join(". ");
        } else if (detail?.message) {
            message = detail.message;
        } else if (response.status === 401) {
            message = "Sessão inválida ou expirada.";
        }

        const error = new Error(message);

        error.status = response.status;
        error.data = data;

        throw error;
    }

    return data;
}

// ============================================
// AUTENTICAÇÃO
// ============================================

// Registar um novo utilizador
export async function register(name, email, password) {
    return request("/auth/register", {
        method: "POST",
        body: {
            name,
            email,
            password,
        },
    });
}

// Iniciar sessão
export async function login(email, password) {
    return request("/auth/login", {
        method: "POST",
        body: {
            email,
            password,
        },
    });
}

// Obter o utilizador autenticado
export async function getCurrentUser(token) {
    return request("/auth/me", {
        token,
    });
}

// Terminar sessão
export async function logout(token) {
    return request("/auth/logout", {
        method: "POST",
        token,
    });
}

// ============================================
// QUIZ
// ============================================

// Obter categorias do quiz
export async function getQuizCategories(token) {
    return request("/quiz/categories", {
        token,
    });
}

// Obter perguntas e opções da base de dados
export async function getQuizQuestions(
    token,
    categoryId = null
) {
    const query =
        categoryId !== null
            ? `?category_id=${encodeURIComponent(categoryId)}`
            : "";

    return request(`/quiz/questions${query}`, {
        token,
    });
}

// Iniciar uma tentativa de quiz
export async function startQuiz(token) {
    return request("/quiz/start", {
        method: "POST",
        token,
    });
}

// Guardar ou atualizar uma resposta
export async function saveQuizAnswer(
    attemptId,
    questionId,
    optionId,
    token
) {
    return request("/quiz/answer", {
        method: "POST",
        token,
        body: {
            attempt_id: attemptId,
            question_id: questionId,
            option_id: optionId,
        },
    });
}

// Terminar quiz e receber resultado
export async function finishQuiz(attemptId, token) {
    return request(`/quiz/finish/${attemptId}`, {
        method: "POST",
        token,
    });
}

// Obter histórico de resultados
export async function getQuizHistory(token) {
    return request("/quiz/history", {
        token,
    });
}

// Obter último resultado
// Endpoint acordado, ainda a implementar no backend
export async function getLatestQuizResult(token) {
    return request("/quiz/latest", {
        token,
    });
}

// ============================================
// TREINO COM IA — SIMULAÇÃO TEMPORÁRIA
// ============================================

// Remover esta simulação quando o backend
// das conversas com IA estiver implementado.

const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

const REPLIES = {
    vermelho: [
        "Vamos direto ao assunto. O que propões exatamente?",
        "Certo. E qual é o resultado concreto que esperas?",
        "Bom argumento. Preciso de uma resposta até sexta.",
    ],

    amarelo: [
        "Adoro a energia! Conta-me mais sobre essa ideia.",
        "Isso pode ser incrível! Como imaginas o grupo a participar?",
        "Gosto muito! Vamos pensar em como tornar isto divertido.",
    ],

    verde: [
        "Obrigado por partilhares. Como te sentes em relação a isso?",
        "Percebo. Quero ter a certeza de que estamos os dois confortáveis.",
        "Faz sentido. Podemos encontrar um meio-termo juntos?",
    ],

    azul: [
        "Interessante. Que dados sustentam essa proposta?",
        "Podes detalhar as etapas e os prazos?",
        "Compreendo. Quais são os riscos que identificaste?",
    ],
};

export async function sendTrainingMessage(style, turn, _text) {
    await wait(900);

    const list = REPLIES[style];

    return {
        reply: list[turn % list.length],
        tip: `Dica: com um perfil ${STYLES[style].name}, ${STYLES[style].tips[turn % 3].toLowerCase()}.`,
    };
}

// ============================================
// CENÁRIOS DE TREINO
// ============================================

export async function getScenarios(token) {
    return request("/scenarios", {
        token
    });
}

// ============================================
// CONVERSAS COM IA
// ============================================

export async function createConversation(
    scenarioId,
    styleId,
    token
) {
    return request("/conversations", {
        method: "POST",
        token,
        body: {
            scenario_id: scenarioId,
            style_id: styleId
        }
    });
}

export async function getConversations(token) {
    return request("/conversations", {
        token
    });
}

export async function getConversation(
    conversationId,
    token
) {
    return request(
        `/conversations/${conversationId}`,
        { token }
    );
}

// ============================================
// MENSAGENS
// ============================================

export async function getConversationMessages(
    conversationId,
    token
) {
    return request(
        `/conversations/${conversationId}/messages`,
        { token }
    );
}

export async function sendConversationMessage(
    conversationId,
    content,
    token
) {
    return request(
        `/conversations/${conversationId}/messages`,
        {
            method: "POST",
            token,
            body: {
                content
            }
        }
    );
}

// ============================================
// CONCLUSÃO E FEEDBACK
// ============================================

export async function finishConversation(
    conversationId,
    token
) {
    return request(
        `/conversations/${conversationId}/finish`,
        {
            method: "POST",
            token
        }
    );
}

export async function getConversationFeedback(
    conversationId,
    token
) {
    return request(
        `/conversations/${conversationId}/feedback`,
        { token }
    );
}

// ============================================
// DASHBOARD E ESTATÍSTICAS
// ============================================

export async function getDashboard(token) {
    return request("/dashboard", {
        token
    });
}

// ============================================
// EVOLUÇÃO DO UTILIZADOR
// ============================================

export async function getEvolution(token) {
    return request("/evolution", {
        token
    });
}

// ============================================
// CONTEÚDOS DOS PERFIS
// ============================================

export async function getProfileContent(profileId, token) {
    return request(`/profiles/${profileId}/content`, {
        token
    });
}
