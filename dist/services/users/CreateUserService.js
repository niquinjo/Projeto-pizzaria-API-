"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateUserService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const bcryptjs_1 = require("bcryptjs");
class CreateUserService {
    async execute({ name, email, password }) {
        // Lógica para criar um usuário
        //verificar se o email foi enviado
        if (!email) {
            throw new Error("Email incorreto");
        }
        //verificar se o email já está cadastrado
        const userAlreadyExists = await prisma_1.default.user.findFirst({
            where: {
                email: email
            }
        });
        if (userAlreadyExists) {
            throw new Error("Usuário já existe");
        }
        //criar o usuário e criptografar a senha
        const passwordHash = await (0, bcryptjs_1.hash)(password, 8); //o '8' é a quantidade de vezes que a senha vai ser rodada no algoritmo de hash, ou seja, quanto maior o número, mais seguro, mas também mais lento
        const user = await prisma_1.default.user.create({
            data: {
                name: name,
                email: email,
                password: passwordHash,
            }, select: {
                id: true,
                name: true,
                email: true
            }
        });
        return user;
    }
}
exports.CreateUserService = CreateUserService;
//# sourceMappingURL=CreateUserService.js.map