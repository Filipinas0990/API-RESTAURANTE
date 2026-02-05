import express from 'express';
import { router } from './routes'
import { errorHandling } from './middlewares/error-handling';

const PORT = 333

const app = express();

app.use(express.json());
app.use(router);
app.use(errorHandling);

app.listen(PORT, () => console.log(`MEU servidor está rodando na porta ${PORT}`));