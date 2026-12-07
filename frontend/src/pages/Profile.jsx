
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import {
    Btn,
    Eyebrow,
    Field,
    PageHead
} from "@/components/chroma/ui";

import {
    STYLES,
    dominant,
    ZERO_SCORES
} from "@/lib/chroma";

import {
    getToken,
    clearSession,
    useUser
} from "@/lib/session";

import { logout as apiLogout } from "@/lib/api";

function Profile() {

    const user = useUser();
    const nav = useNavigate();

    const [busy, setBusy] = useState(false);
    const [serverError, setServerError] = useState("");

    // ============================================
    // PREFERÊNCIAS DO UTILIZADOR
    // ============================================

    const prefs = user.prefs ?? {
        lembretes: true,
        dicas: true,
        newsletter: false
    };

    // ============================================
    // PERFIL DE COMUNICAÇÃO
    // ============================================

    const scores = user.scores ?? ZERO_SCORES;

    const dom = dominant(scores);

    const style = dom ? STYLES[dom] : null;

    const profile = user.profile ?? null;

    const identifiedStyles = (
        Array.isArray(user.identifiedStyles)
            ? user.identifiedStyles
            : []
    )
        .map((name) => String(name).toLowerCase())
        .filter((name) => Boolean(STYLES[name]));

    const profileColors = [...new Set(identifiedStyles)]
        .map((name) => STYLES[name].color);

    // ============================================
    // COR DO AVATAR
    // ============================================

    let avatarBackground =
        style?.color ?? "var(--ink, #291F1F)";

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

    const initial =
        user.name?.trim().charAt(0).toUpperCase() || "?";

    // ============================================
    // NOME DO PERFIL
    // ============================================

    const profileName =
        profile?.name ??
        (style
            ? `Estilo ${style.name}`
            : "Perfil por descobrir");

    // ============================================
    // TERMINAR SESSÃO
    // ============================================

    async function logout() {

        if (busy) return;

        setBusy(true);
        setServerError("");

        const token = getToken();

        try {

            if (token) {
                await apiLogout(token);
            }

        } catch (error) {

            // Uma sessão expirada ou inválida
            // pode ser terminada localmente.

            if (
                error.status !== 401 &&
                error.status !== 403
            ) {

                setServerError(
                    "Não foi possível terminar a sessão no servidor. Tenta novamente ou termina apenas a sessão neste navegador."
                );

                return;

            }

        } finally {

            setBusy(false);

        }

        clearSession();

        nav({
            to: "/",
            replace: true
        });
    }

    // ============================================
    // TERMINAR APENAS A SESSÃO LOCAL
    // ============================================

    function localLogout() {

        clearSession();

        nav({
            to: "/",
            replace: true
        });

    }

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div className="max-w-3xl">

            <PageHead
                eyebrow="Perfil"
                title="Perfil e definições"
            />

            {/* INFORMAÇÕES DO UTILIZADOR */}

            <div className="flex items-center gap-5">

                <div
                    className="grid size-20 place-items-center rounded-full font-display text-3xl text-primary-foreground"
                    style={{
                        background: avatarBackground
                    }}
                >

                    {initial}

                </div>

                <div>

                    <p className="font-display text-2xl">
                        {user.name}
                    </p>

                    <p className="text-sm text-muted-foreground">
                        {profileName}
                    </p>

                </div>

            </div>

            {/* DADOS PESSOAIS */}

            <div className="mt-10 grid gap-5 sm:grid-cols-2">

                <Field
                    label="Nome"
                    value={user.name ?? ""}
                    readOnly
                />

                <Field
                    label="Email"
                    type="email"
                    value={user.email ?? ""}
                    readOnly
                />

                <div className="sm:col-span-2">

                    <Btn
                        type="button"
                        disabled
                    >
                        Guardar alterações
                    </Btn>

                    <p className="mt-3 text-xs text-muted-foreground">
                        A edição dos dados pessoais estará disponível brevemente.
                    </p>

                </div>

            </div>

            {/* PREFERÊNCIAS */}

            <div className="mt-14">

                <Eyebrow>Preferências</Eyebrow>

                <div className="mt-4 divide-y divide-border/70 border-y border-border/70">

                    {[
                        ["lembretes", "Lembretes de treino semanais"],
                        ["dicas", "Dicas durante os treinos"],
                        ["newsletter", "Novidades por email"]
                    ].map(([k, l]) => (

                        <div
                            key={k}
                            className="flex items-center justify-between py-4 opacity-60"
                        >

                            <span>{l}</span>

                            <button
                                type="button"
                                role="switch"
                                aria-label={l}
                                aria-checked={Boolean(prefs[k])}
                                disabled
                                className={`relative h-6 w-11 cursor-not-allowed rounded-full transition ${
                                    prefs[k]
                                        ? "bg-primary"
                                        : "bg-muted"
                                }`}
                            >

                                <span
                                    className={`absolute top-0.5 size-5 rounded-full bg-card shadow-soft transition-all ${
                                        prefs[k]
                                            ? "left-[22px]"
                                            : "left-0.5"
                                    }`}
                                />

                            </button>

                        </div>

                    ))}

                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                    A gestão das preferências ainda está em desenvolvimento.
                </p>

            </div>

            {/* ERROS DO SERVIDOR */}

            {serverError && (

                <div
                    role="alert"
                    className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >

                    <p>{serverError}</p>

                    <button
                        type="button"
                        onClick={localLogout}
                        className="mt-3 font-semibold underline"
                    >
                        Terminar sessão apenas neste navegador
                    </button>

                </div>

            )}

            {/* TERMINAR SESSÃO */}

            <Btn
                variant="ghost"
                className="mt-12"
                onClick={logout}
                disabled={busy}
            >

                {busy
                    ? "A terminar sessão…"
                    : "Terminar sessão"
                }

            </Btn>

        </div>

    );
}

export default Profile;
