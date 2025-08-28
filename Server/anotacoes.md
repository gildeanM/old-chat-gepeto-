src = source(código fonte)
dentro da src -> Seu código fonte
fora da src -> Arquivos de configuração

Server que sustenta uma aplicação

Conceito de arquitetura N-layer

camadas:
-controllers: controlar quem acessa e controlar as respostas de devolução(request e responses)

-rotas: quem faz o apontamento de endereços para os nossos controllers

-model: é a forma de entrada/saída de dados no seu servidor

-config: serve para colocar configuraçõoes de outras aplicações(aplicativos de terceiros) e dados não sensiveis

-configurações não embarcadas(.env): serve para isolar dados sensiveis

callscripts
    não são exclusivos do node
    parte scripts no package.json
    "scripts":{
        "start": "node src/server.js", //comando que inicia a nossa aplicação no ambiente real.
        "dev":nodemon src/server.js //comando usado na hora que eu estiver codando
    }

controllers
    basicamente é o controlador de entrada e saida do meu servidor  
    pedido do cliente - request
    resposta do controlador - response

config
    configurações do tipo embarcadas
    utilizadas para diminuir a complexidade dos controladores
    não apresentam dados sensiveis
    diferentes dos demais arquivos destinados à configuração como o dotenv, que abarca dados sensiveis
    