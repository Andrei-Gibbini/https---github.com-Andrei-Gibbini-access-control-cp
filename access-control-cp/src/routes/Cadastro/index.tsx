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
            <div>
                <h1 >Cadastro de Usuário</h1>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <div>
                        <label htmlFor="nome" >Nome:</label>
                        <input
                            type="text"
                            id="nome"
                            {...register("nome", {
                                required: "O nome é obrigatório.",
                                minLength: { value: 3, message: "O nome deve ter no mínimo 3 caracteres." }
                            })}
                        />
                        {errors.nome && (
                            <p>{errors.nome.message}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="nomeUsuario">Nome de Usuário:</label>
                        <input
                            type="text"
                            id="nomeUsuario"
                            {...register("nomeUsuario", {
                                required: "O nome de usuário é obrigatório.",
                                minLength: { value: 3, message: "O usuário deve ter no mínimo 3 caracteres." }
                            })}
                        />
                        {errors.nomeUsuario && (
                            <p >{errors.nomeUsuario.message}</p>
                        )}
                        {userError && <p>{userError}</p>}
                    </div>

                    <div>
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            {...register("email", {
                                required: "O e-mail é obrigatório.",
                                pattern: {
                                    value: /^\S+@\S+$/i,
                                    message: "Formato de e-mail inválido."
                                }
                            })}
                        />
                        {errors.email && (
                            <p >{errors.email.message}</p>
                        )}
                        {emailError && <p>{emailError}</p>}
                    </div>

                    <div>
                        <button type="submit">Cadastrar</button>
                    </div>
                </form>
                <p>
                    Já tem uma conta?
                    <Link to="/" >
                        Faça Login
                    </Link>
                </p>
            </div>
        </main>
    );
}