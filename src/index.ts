import { server } from './server/server'

server.listen(process.env.PORT||3333,() => {
    //process.env. para chamar variáveis de ambiente
    console.log(`Essa mensagem aparece no CONSOLE\n         App rodando!\nPorta sendo utilizada ${process.env.PORT}`);
});