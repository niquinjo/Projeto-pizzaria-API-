import prismaClient from "../../prisma";
import { hash } from "bcryptjs";


interface UserRequest {
    name: string;
    email: string;
    password: string;
}

class CreateUserService {
    async execute({ name, email, password }: UserRequest) {
        // Lógica para criar um usuário

        //verificar se o email foi enviado
        if(!email) {
            throw new Error("Email incorreto");
        }
        //verificar se o email já está cadastrado
        const userAlreadyExists = await prismaClient.user.findFirst({
            where: {
                email: email
            }
        })
        if(userAlreadyExists) {
            throw new Error("Usuário já existe");
        }
        //criar o usuário e criptografar a senha
        
        const passwordHash = await hash(password, 8); //o '8' é a quantidade de vezes que a senha vai ser rodada no algoritmo de hash, ou seja, quanto maior o número, mais seguro, mas também mais lento

        const user = await prismaClient.user.create({
            data: {
                name: name,
                email: email,
                password: passwordHash,
            }, select: { //esse 'select' é para retirar a senha da resposta, ou seja, não mostrar a senha no retorno. para ficar mais seguro
                id: true,
                name: true,
                email: true
            }
        })



        return user;
    }
}

export { CreateUserService };