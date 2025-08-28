const inputPrompt = require("../model/input-model");
const openai = require("../config/openai");

module.exports = {
    async sendText(req,res){
        const openaiAI = openai.configuration();
        const inputModel = new inputPrompt(req.body)
        try {
            const response = await openaiAI.createCompletion(
                openai.textCompletion(inputModel)
            );
            
            return res.status(200).json(
                {
                sucess: true,
                data: response.data.choices[0].text
                 }
            )

        } catch (error) {
            return res.status(400).json({
                sucess: false,
                error: error.response ? error.response.data : 'tem erro no servidor'
            })
        }
        /*
        Ao receber a requisição(request), haverá de retornar(return) uma resposta(response). Está será entregue 
        somente se a o estado de conexão rede/servidor estiver ok(.status(200)). E o produto da resposta será uma 
        mensagem em json(.json({})), que diz ao cliente uma mensagem(message:)
        */
    }
    /*
    Async em Node.js refere-se à capacidade de escrever código assíncrono usando operações de E/S não bloqueantes.
    Isso significa que quando o Node.js está executando uma tarefa que envolve operações de E/S (como leitura ou 
    gravação em um arquivo, ou fazendo uma requisição HTTP), ele não bloqueia a execução de outras tarefas. 
    Em vez disso, permite que outras tarefas continuem a ser executadas enquanto aguarda a conclusão da operação de 
    E/S.
    */
    /*
    Códigos síncronos e assíncronos são maneiras diferentes de lidar com operações que levam tempo para serem 
    concluídas, como a leitura ou gravação de arquivos, a realização de solicitações de rede ou a execução de 
    operações de banco de dados.Códigos síncronos são executados de forma sequencial, ou seja, a execução de uma 
    tarefa deve ser concluída antes que a próxima possa começar. Por exemplo, se uma tarefa de leitura de arquivo 
    for executada de forma síncrona, o programa espera até que o arquivo seja lido antes de continuar a execução do 
    código.Por outro lado, códigos assíncronos não aguardam a conclusão de uma tarefa antes de iniciar outra. 
    Em vez disso, eles permitem que outras tarefas continuem a ser executadas enquanto a tarefa assíncrona é 
    realizada em segundo plano. Quando a tarefa assíncrona é concluída, o código é notificado e pode lidar com o 
    resultado.O código assíncrono é geralmente preferido em situações em que é necessário lidar com operações de 
    entrada e saída de longa duração, porque permite que o programa continue a ser executado, mesmo quando essas 
    operações estão em andamento. Isso pode melhorar significativamente o desempenho e a capacidade de resposta do 
    programa.
    */
}