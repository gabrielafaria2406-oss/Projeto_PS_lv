
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, LoaderCircle, AlertCircle } from "lucide-react";

import { Logo } from "@/components/chroma/Logo";
import { STYLES, dominant, ZERO_SCORES } from "@/lib/chroma";
import { UserContext, useSession } from "@/lib/session";

// ============================================
// LINKS DE NAVEGAÇÃO
// ============================================

const LINKS = [
    { to: "/inicio", label: "Início" },
    { to: "/meu-estilo", label: "O meu estilo" },
    { to: "/treinar", label: "Treinar" },
    { to: "/historico", label: "Histórico" },
];

function PrivateLayout() {

    const { ready, user, error } = useSession();

    const nav = useNavigate();

    const [open, setOpen] = useState(false);

    // ============================================
    // PROTEÇÃO DAS PÁGINAS PRIVADAS
    // ============================================

    useEffect(() => {

        if (ready && !user && !error) {
            nav({
                to: "/login",
                replace: true
            });
        }

    }, [ready, user, error, nav]);

    // ============================================
    // ESTADO DE CARREGAMENTO
    // ============================================

    if (!ready) {

        return (

            <div className="flex min-h-screen items-center justify-center">

                <div className="flex flex-col items-center gap-4">

                    <LoaderCircle
                        className="size-8 animate-spin text-primary"
                    />

                    <p className="text-sm text-muted-foreground">
                        A verificar a tua sessão…
                    </p>

                </div>

            </div>

        );
    }

    // ============================================
    // ERRO DE COMUNICAÇÃO COM O BACKEND
    // ============================================

    if (error) {

        return (

            <div className="flex min-h-screen items-center justify-center px-6">

                <div className="w-full max-w-md rounded-3xl border bg-card p-8 text-center shadow-soft">

                    <AlertCircle
                        className="mx-auto mb-4 size-10 text-chroma-red"
                    />

                    <h1 className="text-2xl font-semibold">
                        Não foi possível validar a sessão
                    </h1>

                    <p className="mt-3 text-sm text-muted-foreground">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-6 w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                        Tentar novamente
                    </button>

                    <Link
                        to="/login"
                        className="mt-4 inline-block text-sm text-muted-foreground hover:underline"
                    >
                        Voltar ao login
                    </Link>

                </div>

            </div>

        );
    }

    // Não apresentar páginas privadas sem utilizador

    if (!user) {
        return <div className="min-h-screen" />;
    }

    // ============================================
    // PERFIL DO UTILIZADOR
    // ============================================

    const scores = user.scores ?? ZERO_SCORES;

    const dom = dominant(scores);

    const style = dom ? STYLES[dom] : null;

    // Normalizar os estilos devolvidos pelo backend

    const identifiedStyles = (
        Array.isArray(user.identifiedStyles)
            ? user.identifiedStyles
            : []
    )
        .map((name) => String(name).toLowerCase())
        .filter((name) => Boolean(STYLES[name]));

    const profileColors = [...new Set(identifiedStyles)]
        .map((name) => STYLES[name].color);

    // Cor do avatar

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

    const link =
        "rounded-full px-4 py-2 text-sm transition hover:bg-accent";

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <div className="min-h-screen">

            <header className="sticky top-0 z-20 bg-background/85 backdrop-blur">

                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

                    <Logo to="/inicio" />

                    {/* MENU DESKTOP */}

                    <nav className="hidden gap-1 md:flex">

                        {LINKS.map((l) => (

                            <Link
                                key={l.to}
                                to={l.to}
                                className={link}
                                activeProps={{
                                    className:
                                        "bg-card shadow-soft font-semibold"
                                }}
                            >

                                {l.label}

                            </Link>

                        ))}

                    </nav>

                    <div className="flex items-center gap-2">

                        {/* AVATAR DO UTILIZADOR */}

                        <Link
                            to="/perfil"
                            aria-label="Perfil"
                            className="grid size-10 place-items-center rounded-full font-semibold text-primary-foreground transition hover:scale-105"
                            style={{
                                background: avatarBackground
                            }}
                        >

                            {initial}

                        </Link>

                        {/* BOTÃO DO MENU MOBILE */}

                        <button
                            type="button"
                            className="grid size-10 place-items-center md:hidden"
                            aria-label="Menu"
                            aria-expanded={open}
                            onClick={() => setOpen(!open)}
                        >

                            {open ? <X /> : <Menu />}

                        </button>

                    </div>

                </div>

                {/* MENU MOBILE */}

                {open && (

                    <nav
                        className="flex flex-col gap-1 px-6 pb-4 md:hidden"
                        onClick={() => setOpen(false)}
                    >

                        {[
                            ...LINKS,
                            {
                                to: "/conteudos",
                                label: "Conteúdos"
                            },
                            {
                                to: "/evolucao",
                                label: "Evolução"
                            }
                        ].map((l) => (

                            <Link
                                key={l.to}
                                to={l.to}
                                className={link}
                            >

                                {l.label}

                            </Link>

                        ))}

                    </nav>

                )}

            </header>

            {/* CONTEÚDO DAS PÁGINAS PRIVADAS */}

            <main className="mx-auto max-w-6xl px-6 pb-24 pt-10">

                <UserContext.Provider value={user}>

                    <Outlet />

                </UserContext.Provider>

            </main>

        </div>

    );
}

export default PrivateLayout;
