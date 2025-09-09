import express, { Request, Response, NextFunction}  from 'express';
import 'express-async-errors';
import cors from 'cors';
import path from 'path';

import fileUpload from 'express-fileupload';
import { router } from './routes';


const app = express();

app.use(express.json());
app.use(cors()); // liberar acesso para qualquer front-end, IP e HTTP do projeto. ex: o middleware de error vai poder ser usado em todos processos.
app.use(fileUpload ({
    limits: {fileSize: 50 * 1024 * 1024 } //no max uma ft de 50mb
}))
app.use(router);

app.use(
    '/files',
    express.static(path.resolve(__dirname, '..', 'tmp'))
)

app.use((err: Error, req: Request, res: Response, next: NextFunction)=> {
    if(err instanceof Error) {
        return res.status(400).json({
            error: err.message
        });
    }

    return res.status(500).json({
        status: "error",
        message: "Internal Server Error"
    });
})

app.listen(process.env.PORT, () => {
    console.log('------PIZZA QUASE SAINDO DO FORNO------');
});

