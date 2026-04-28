Desafio Técnico — Tela de Condições Ambientais
Objetivo

O objetivo deste desafio é avaliar conhecimentos em:

JavaScript / TypeScript
manipulação de dados
atualização de interface
tratamento de valores inválidos
validações
organização e legibilidade de código
Contexto

O sistema possui uma tela responsável por apresentar as condições ambientais atuais do equipamento.

Nessa tela são exibidas informações como:

temperatura
umidade
pressão atmosférica
timestamp da leitura

Ao iniciar a página, o sistema deve carregar automaticamente as informações mais recentes disponíveis.

Além disso, existe um botão de atualização responsável por buscar novamente os dados e atualizar as informações exibidas na tela.

Atualmente a aplicação possui alguns problemas de funcionamento e melhorias pendentes.

Atividades
Correção de Bugs
1. Corrigir exibição do timestamp ao iniciar a página

Atualmente, ao abrir a tela, o timestamp não é exibido corretamente na primeira carga.

O candidato deverá identificar a causa do problema e garantir que o timestamp seja apresentado corretamente logo ao iniciar a página.

2. Corrigir atualização das informações no botão "Atualizar"

Atualmente, ao clicar no botão de atualização, os dados exibidos na tela não são atualizados corretamente.

O candidato deverá corrigir esse comportamento para que as informações sejam atualizadas sempre que o botão for acionado.

Melhorias
3. Tratar valores NaN

O sistema atualmente pode apresentar valores NaN na interface.

Esse comportamento não deve ocorrer.

Sempre que um valor inválido for recebido (NaN), o sistema deverá apresentar:

--

no lugar do valor.

4. Limitar exibição para duas casas decimais

Os valores numéricos exibidos na tela devem apresentar no máximo duas casas decimais.

Exemplo:

25.12
5. Validar limites das condições ambientais

Existe um objeto chamado limites já implementado na controller da aplicação.

O candidato deverá utilizar esse objeto para validar os valores recebidos.

Quando um valor estiver fora dos limites permitidos, a interface deverá apresentar o texto:

(valor) fora dos limites

Exemplo:

105.00 fora dos limites