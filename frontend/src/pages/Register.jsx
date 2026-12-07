
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/chroma/AuthShell";
import { Btn, Field } from "@/components/chroma/ui";
import { register, login } from "@/lib/api";
import { signIn } from "@/lib/session";

function Registo() {

    const nav = useNavigate();

    const [f, setF] = useState({
        name: "",
        email: "",
        password: "",
        confirm: ""
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [busy, setBusy] = useState(false);
    const [accountCreated, setAccountCreated] = useState(false);

    // ============================================
    // ATUALIZAR CAMPOS DO FORMULÁRIO
    // ============================================

    const set = (k) => (e) => {

        setF((previous) => ({
            ...previous,
            [k]: e.target.value
        }));

        setErrors((previous) => ({
            ...previous,
            [k]: undefined
        }));

        setServerError("");
    };

    // ============================================
    // REGISTAR UTILIZADOR
    // ============================================

    async function submit(e) {

        e.preventDefault();

        if (busy || accountCreated) return;

        setServerError("");

        const er = {};

        const normalizedName = f.name.trim();
        const normalizedEmail = f.email.trim().toLowerCase();

        // Validar nome

        if (normalizedName.length < 2) {
            er.name = "Indica o teu nome.";
        } else if (normalizedName.length > 100) {
            er.name = "O nome não pode exceder 100 caracteres.";
        }

        // Validar email

        if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
            er.email = "Introduz um email válido.";
        }

        // Validar palavra-passe

        if (f.password.length < 8) {
            er.password = "Usa pelo menos 8 caracteres.";
        } else if (f.password.length > 128) {
            er.password = "A palavra-passe não pode exceder 128 caracteres.";
        }

        // Confirmar palavra-passe

        if (f.confirm !== f.password) {
            er.confirm = "As palavras-passe não coincidem.";
        }

        setErrors(er);

        if (Object.keys(er).length) {
            return;
        }

        setBusy(true);

        let registered = false;

        try {

            // Criar conta na base de dados

            await register(
                normalizedName,
                normalizedEmail,
                f.password
            );

            registered = true;

            setAccountCreated(true);

            // Efetuar login automaticamente

            const response = await login(
                normalizedEmail,
                f.password
            );

            // Guardar o utilizador e o token JWT

            signIn(response);

            // Encaminhar para o quiz

            nav({ to: "/quiz" });

        } catch (error) {

            if (registered) {

                setServerError(
                    "A tua conta foi criada com sucesso, mas não foi possível iniciar sessão automaticamente. Inicia sessão através da página de login."
                );

            } else {

                setServerError(
                    error.message ||
                    "Não foi possível criar a conta."
                );

            }

        } finally {

            setBusy(false);

        }
    }

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <AuthShell
            title="Criar conta"
            text="Em poucos minutos descobres a tua cor."
        >

            <form
                onSubmit={submit}
                className="space-y-4"
                noValidate
            >

                {/* MENSAGENS DO SERVIDOR */}

                {serverError && (

                    <div
                        role="alert"
                        className={
                            accountCreated
                                ? "rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                                : "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                        }
                    >

                        {serverError}

                    </div>

                )}

                {/* NOME */}

                <Field
                    label="Nome"
                    value={f.name}
                    onChange={set("name")}
                    error={errors.name}
                    autoComplete="name"
                    disabled={busy || accountCreated}
                />

                {/* EMAIL */}

                <Field
                    label="Email"
                    type="email"
                    value={f.email}
                    onChange={set("email")}
                    error={errors.email}
                    autoComplete="email"
                    disabled={busy || accountCreated}
                />

                {/* PALAVRA-PASSE */}

                <Field
                    label="Palavra-passe"
                    type="password"
                    value={f.password}
                    onChange={set("password")}
                    error={errors.password}
                    autoComplete="new-password"
                    disabled={busy || accountCreated}
                />

                {/* CONFIRMAR PALAVRA-PASSE */}

                <Field
                    label="Confirmar palavra-passe"
                    type="password"
                    value={f.confirm}
                    onChange={set("confirm")}
                    error={errors.confirm}
                    autoComplete="new-password"
                    disabled={busy || accountCreated}
                />

                {/* BOTÃO DE REGISTO */}

                {!accountCreated ? (

                    <Btn
                        type="submit"
                        disabled={busy}
                        className="w-full"
                    >

                        {busy ? "A criar…" : "Criar conta"}

                    </Btn>

                ) : (

                    <Btn
                        type="button"
                        disabled={busy}
                        className="w-full"
                        onClick={() => nav({ to: "/login" })}
                    >

                        {busy ? "A iniciar sessão…" : "Iniciar sessão"}

                    </Btn>

                )}

            </form>

            {/* LINK PARA LOGIN */}

            <p className="mt-6 text-center text-sm text-muted-foreground">

                Já tens conta?{" "}

                <Link
                    to="/login"
                    className="font-semibold text-foreground underline-offset-4 hover:underline"
                >

                    Iniciar sessão

                </Link>

            </p>

        </AuthShell>
    );
}

export default Registo;
