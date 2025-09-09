import prismaClient from "../../prisma";
import { compare } from "bcryptjs";
import { sign } from "jsonwebtoken";

interface AuthRequest {
    email: string;
    password: string;
}

class AuthUserService {
    async execute({ email, password }: AuthRequest) {
        // Lógica para autenticar um usuário

        //verificar se o email existe
        const user = await prismaClient.user.findFirst({
            where: {
                email: email
            }
        })
        
        if(!user) {
            throw new Error("Usuário não encontrado");
        }

        //verificar se a senha está correta
        //o 'compare' é uma função do bcryptjs que compara a senha enviada com a senha criptografada no banco de dados
        const passwordMatch = await compare(password, user.password);


        //se deu certo, gerar um token JWT e devolver os dados do usuário

        const token = sign(
            {
                name: user.name,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                subject: user.id,
                expiresIn: '30d'
            }
        )

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            token: token
        }
    }
}

export { AuthUserService };