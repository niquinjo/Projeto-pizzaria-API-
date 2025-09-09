import { Response, Request, NextFunction } from "express";
import { verify } from "jsonwebtoken";

interface Payload {
    sub: string; //id do usuário
}

export function isAuthenticated(req: Request, res: Response, next: NextFunction) {

    //Receber o token
    const authToken = req.headers.authorization;

    if (!authToken) {
        return res.status(401).end();
    }

    const [, token] = authToken.split(" "); //Bearer + token
    
    try {
        //Validar o token
        const { sub } = verify(
            token, 
            process.env.JWT_SECRET) as Payload;
            
        //Recuperar o id do usuário e colocar dentro de uma variável user_id dentro do request
            req.user_id = sub;

            return next();
            
        }catch(err) {
        return res.status(401).end();
    }
    
}