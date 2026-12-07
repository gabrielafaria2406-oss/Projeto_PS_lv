
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/chroma/AuthShell";
import { Btn, Field } from "@/components/chroma/ui";
import { login } from "@/lib/api";
import { signIn } from "@/lib/session";

function Login() {

    const nav = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [busy, setBusy] = useState(false);

    // ============================================
    // AUTENTICAÇÃO DO UTILIZADOR
    // ============================================

    async function submit(e) {

        e.preventDefault();

        if (busy) return;

        setServerError("");

        const er = {};
        const normalizedEmail = email.trim().toLowerCase();

        // Validar email
        if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
            er.email = "Introduz um email válido.";
        }

        // Validar palavra-passe
        if (!password) {
            er.password = "Introduz a tua palavra-passe.";
        }

        setErrors(er);

        if (Object.keys(er).length) {
            return;
        }

        setBusy(true);

        try {

            // Efetuar login através da API
            const response = await login(
                normalizedEmail,
                password
            );

            // Guardar o utilizador e o token JWT
            signIn(response);

            // Encaminhar para o dashboard
            nav({ to: "/inicio" });

        } catch (error) {

            // Apresentar erros devolvidos pelo backend
            setServerError(
                error.message ||
                "Não foi possível iniciar sessão."
            );

        } finally {

            setBusy(false);

        }
    }

    // ============================================
    // INTERFACE
    // ============================================

    return (

        <AuthShell
            title="Bem-vinda de volta"
            text="Entra com o teu email e palavra-passe."
        >

            <form
                onSubmit={submit}
                className="space-y-5"
                noValidate
            >

                {/* MENSAGEM DE ERRO DO SERVIDOR */}

                {serverError && (

                    <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                        {serverError}
                    </div>

                )}

                {/* EMAIL */}

                <Field
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setServerError("");
                    }}
                    error={errors.email}
                    placeholder="email@exemplo.com"
                    autoComplete="email"
                    disabled={busy}
                />

                {/* PALAVRA-PASSE */}

                <Field
                    label="Palavra-passe"
                    type="password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setServerError("");
                    }}
                    error={errors.password}
                    placeholder="password"
                    autoComplete="current-password"
                    disabled={busy}
                />

                {/* BOTÃO DE LOGIN */}

                <Btn
                    type="submit"
                    disabled={busy}
                    className="w-full"
                >

                    {busy ? "A entrar…" : "Entrar"}

                </Btn>

            </form>

            {/* LINK PARA REGISTO */}

            <p className="mt-6 text-center text-sm text-muted-foreground">

                Ainda não tens conta?{" "}

                <Link
                    to="/registo"
                    className="font-semibold text-foreground underline-offset-4 hover:underline"
                >
                    Criar conta
                </Link>

            </p>

        </AuthShell>
    );
}

export default Login;
