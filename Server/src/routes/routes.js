const express = require("express");
const promptController = require("../controllers/prompt-controller");
//FIZ UMA IMPORTAÇÃO, LICANDO O MEU CONTROLADOR À MINHA ROTA

const routes = express.Router();
/*
NESTE CASO, ESPECIFICO QUE VOU, UTILIZAR A PARTE DO MEU EXPRESS QUE JÁ POSSUI A FUNÇÃO PREDEFINIDA DE CUIDAR 
DAS MINHAS ROTAS
*/

routes.post('/api/prompt', promptController.sendText)
/*
post(): É usado para enviar informações ao servidor. Por exemplo, se você deseja enviar um formulário com informações 
do usuário, pode usar o verbo POST para enviar os dados ao servidor.
(/api/prompt,): É o caminho que vai ser usado para chegar até o controlador
(,promptController.sendText): aponta a direção/localização do controlador
*/

module.exports = routes;//Exportação das nossas rotas(routes)

//http://localhost:5001/api/prompt : link pelo qual se poderá ter acesso aplicação
/*Observações: 
    não poderá ser visualizado normalmente no browser, pois esta é somente a parte back da aplicação
    é possivel um dev back visualizar o seu resultado atraveis de plataformas como a extensão Thunder Client, que 
    imita um cliente com os seus requests
*/