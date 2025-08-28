const app = require("./app"); 
/*DA MESMA FORMA QUE AS OUTRAS IMPORTAÇÕES, SÓ QUE NESTE CASO SE VÊ NECESSARIO A ESPECIFICAÇÃO COM ./,
ISTO PARA INDICAR QUE É UMA PARTE DO MEU PROJETO E NÃO DEPENDENCIA*/

/*
const port = 5000;//DEFINE A PORTA COMO 5000
ISTO, NO ENTANTO, É SOMENTE UM TESTE, TENDO EM VISTA QUE A MINHA PORTA NÃO SERÁ SEMPRE 5000, TENDO EM VISTA QUE 
ELA PODE VARIAR OU JÁ ESTAR EM USO, O QUE HÁ MUITAS VEZES DE UM SERVIDOR PARA OUTRO.É PARA ISSO QUE UTILIZAMOS O 
.ENV, ONDE FICARÁ RESPONSAVEL POR CONFIGURAÇÕES COMO AS PORTAS(MOLHO DE CHAVES PARA A ABRIR AS PORTAS DA MINHA CASA)
*/
const port = process.env.PORT || 5000;
/*
NESTE CASO, VAMOS UTILIZAR O NOSSO ENV. PARA ISSO, VAMOS INDICAR QUE ELE VAI PEGAR DO MEU PROCESSO ATUAL
process
PEGAR O MEU ENV
.env
POR FIM PEGAR QUEM EU DEFINI COMO PORTA DENTRO DO MEU MOLHO DE CHAVES, que foi definido como 5001 no arquivo .env
.PORT
Logo após utilizo dois pipes, para indicar uma segunda opção(ou), que é o 5000
*/

app.listen(port, ()=>{
    console.log(`Server listening on ${port}`);//Forma de concatenação, `string ${var/const/let}`
})
/*
.listen() -> fará com que o meu servidor fique ouvindo
(port,) -> indicação da port do servidor
(, ()=>{}) -> função de callback, função que é chamada quando o servidor é iniciado
*/

