import { useForm, type SubmitHandler } from 'react-hook-form';
import type { TipoUsuario } from '../../types/tipoUsuario';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Cadastro() {
    const navigate = useNavigate();
    const [userError, setUserError] = useState('');
    const [emailError, setEmailError] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<TipoUsuario>({
        mode: "onSubmit",
    });

    const onSubmit: SubmitHandler<TipoUsuario> = async (data) => {
        setUserError('');
        setEmailError('');

        try {
            const userCheckResp = await fetch(`http://localhost:3001/usuarios?nomeUsuario=${data.nomeUsuario}`);
            const userExistente = await userCheckResp.json();

            if (userExistente.length > 0) {
                setUserError("Este nome de usuário já está em uso.");
                return;
            }

            const emailCheckResp = await fetch(`http://localhost:3001/usuarios?email=${data.email}`);
            const emailExistente = await emailCheckResp.json();

            if (emailExistente.length > 0) {
                setEmailError("Este e-mail já está cadastrado.");
                return;
            }

            const resp = await fetch("http://localhost:3001/usuarios", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (!resp.ok) {
                throw new Error(`Falha no cadastro (HTTP ${resp.status})`);
            }

            alert("Cadastro feito com sucesso!");
            navigate("/");
        } catch (error) {
            alert("Erro ao cadastrar!");
            console.error("Erro ao cadastrar:", error);
        }
    };

    return (
        <main>
            <h1>Cadastro de Usuário</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div>
                    <label htmlFor="nome">Nome:</label>
                    <input
                        type="text"
                        id="nome"
                        {...register('nome', { required: true })}
                    />
                </div>

                <div>
                    <label htmlFor="nomeUsuario">Nome de Usuário:</label>
                    <input
                        type="text"
                        id="nomeUsuario"
                        {...register('nomeUsuario', { required: true })}
                    />
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        {...register('email', { required: true })}
                    />
                </div>

                <div>
                    <button type="submit">Cadastrar</button>
                </div>
            </form>
            <p className="login-prompt">
                Já tem uma conta?
                <Link to="/" className="login-link">
                    Faça Login
                </Link>
            </p>
        </main>
    );
}