# Zero Grau — protótipo de atendimento

Protótipo front-end responsivo para demonstrar cardápio, carrinho, solicitações de delivery, retirada, consumo no restaurante, reservas e geração de uma mensagem organizada para WhatsApp.

## Abrir

Abra `index.html` em um navegador moderno. Para uma experiência mais próxima de hospedagem, sirva a pasta com um servidor estático local (por exemplo, a extensão Live Server do VS Code).

## Modo de demonstração

- A faixa superior informa que o projeto é um protótipo.
- Os seis produtos, preços, textos e ilustrações do cardápio são fictícios e identificados como exemplos.
- Nenhum pedido, pagamento ou reserva é enviado ou registrado.
- A mensagem final pode ser copiada e também abre o WhatsApp de teste no número informado pelo usuário. A mensagem contém aviso explícito de que não é um pedido real; o usuário precisa tocar em Enviar no WhatsApp.
- Nenhum dado é persistido em banco de dados ou `localStorage`.

## Configurações pendentes

No início de `js/app.js`, revisar `CONFIG` após validação:

- `whatsappNumber`: número informado para teste (`554497112514`). Confirmar se está correto e se possui WhatsApp antes de qualquer uso real.
- Endereço oficial e link de localização (ainda não exibidos como dado confirmado).
- Cardápio, preços, descrições, fotografias e adicionais reais. A seção especial de feijoada de sábado foi transcrita da arte enviada; validar especialmente a correspondência dos preços P/M/G antes de publicação comercial.
- Confirmação de localidades e condições de atendimento.

As taxas cadastradas no protótipo refletem as informações comunicadas para o projeto: Santo Inácio R$ 3,00 e Condomínio Oasis R$ 5,00. Santa Inês permanece como região a consultar.

## Fluxos incluídos

1. Delivery: endereço, região, horário desejado e pagamento.
2. Retirada: nome, dia e horário desejado.
3. Consumo no restaurante: quantidade de pessoas, horário e solicitação de mesa.
4. Revisão e montagem de mensagem personalizada para WhatsApp.
5. Perguntas frequentes e páginas demonstrativas de privacidade, condições de atendimento e cancelamentos/reembolsos.

## Limitações deliberadas

Este projeto não é um sistema de produção. Não possui backend, disponibilidade em tempo real, cálculo de rota, processamento de pagamento, agenda real de mesas ou confirmação automática de pedido. A equipe da Zero Grau deverá confirmar manualmente cada solicitação.

O código pode ser mantido em um repositório GitHub. A hospedagem da versão comercial deve ser feita em um serviço que autorize expressamente esse uso; não publicar uma operação comercial pelo GitHub Pages.

## Feijoada de sábado

- A arte enviada foi copiada para `assets/images/feijoada-sabado.webp` e aparece como referência visual no cardápio.
- Foram cadastrados: marmitex de feijoada P/M/G (R$ 19,90 / R$ 24,90 / R$ 28,90), feijoada pura (R$ 32,90), Kit Separadinho (R$ 73,90) e Kit Tradicional — 2 peças (R$ 54,90).
- Os itens estão marcados como exclusivos de sábado e a validação do formulário impede selecionar outra data quando eles estiverem no carrinho.
- Os preços P/M/G foram copiados da coluna lateral da arte; confirmar com a Zero Grau se se aplicam exatamente ao marmitex de feijoada antes de qualquer publicação comercial.
- Os produtos usam ilustrações/emoji como marcadores; o cartaz original está disponível como imagem no site. Substituir por fotos reais dos alimentos quando disponíveis.

## WhatsApp de teste

O número foi configurado conforme informado: `+55 44 9711-2514` (armazenado como `554497112514`). O link usa Click to Chat e abre a conversa com uma mensagem identificada como TESTE DO PROTÓTIPO — NÃO É UM PEDIDO REAL. Nada é enviado automaticamente. Verificar o número se o WhatsApp não reconhecer o contato. Não usar dados reais de clientes durante a demonstração.


## Logotipo e abertura de boas-vindas

- O logotipo fornecido pela Zero Grau está em `assets/images/logo-zero-grau.png`.
- O cabeçalho exibe a marca no canto superior esquerdo; o rodapé também utiliza o mesmo logotipo.
- Na abertura do protótipo, aparece uma apresentação breve com a frase “Seja bem-vindo à Zero Grau”, botão “Entrar no site” e animações CSS.
- A abertura fecha automaticamente após alguns segundos ou imediatamente pelo botão. A preferência por movimento reduzido é respeitada.
- A arte original foi mantida, com recorte circular para uso nos elementos de marca.
