import { useForm } from 'react-hook-form';

import type { TipoUsuario } from '../../types/tipoUsuario';

export default function Cadastro() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<TipoUsuario>({
        mode: "onSubmit",
    });

    const onSubmit = (data: TipoUsuario) => {
        console.log("Dados de cadastro (apenas simulação):", data);
        alert('Formulário submetido. Próxima Etapa: Verificar Duplicidade e POST.');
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
        </main>
    );
}