# Zero Grau — experiência digital premium (protótipo)

Protótipo front-end responsivo para demonstrar uma experiência digital da Lanchonete e Restaurante Zero Grau, em Santo Inácio–PR. A atualização preserva a estrutura e os fluxos do projeto existente e acrescenta a identidade visual baseada no logotipo fornecido, uma seção especial de bebidas e a lista de itens transcrita do cardápio enviado.

## Abrir localmente

1. Extraia a pasta do ZIP.
2. Abra a pasta no VS Code.
3. Inicie um servidor estático local (por exemplo, Live Server) ou execute `python -m http.server 8000` dentro da pasta.
4. Acesse `http://localhost:8000`.

Abrir diretamente `index.html` também pode funcionar, mas um servidor local é recomendado para uma experiência mais consistente.

## O que foi atualizado

- Logotipo original de alta resolução no cabeçalho, na abertura e no rodapé.
- Paleta visual alinhada à marca: verde profundo, vermelho, dourado e tons de papel/creme.
- Camada visual `css/premium.css`, separada do CSS estrutural original.
- Seção editorial de refrigerantes, águas e tônica, usando a arte fornecida pela Zero Grau.
- 30 itens de bebidas com volumes e preços transcritos da arte enviada.
- Filtros de categoria e busca continuam integrados ao carrinho.
- A seção de feijoada de sábado e os fluxos anteriores foram preservados.

## Cardápio de bebidas transcrito

Os nomes, tamanhos e preços foram transcritos visualmente do cartaz fornecido. Foram cadastrados 30 itens:

- 200 ml: Pepsi Original (R$ 3,50), Pepsi Black (R$ 3,50), Guaraná Antarctica Original (R$ 3,50), Guaraná Antarctica Zero (R$ 3,50), Coca-Cola (R$ 4,00), Coca-Cola Zero (R$ 4,00).
- 350 ml: Guaraná Antarctica (R$ 6,00), Funada Tubaina (R$ 6,00), Coca-Cola (R$ 6,00), Coca-Cola Zero (R$ 6,00), Sprite (R$ 6,00), Fanta Laranja (R$ 6,00).
- 600 ml: Coca-Cola (R$ 8,00), Coca-Cola Zero (R$ 8,00), Funada Tubaina (R$ 5,00), Funada Tubaina Zero (R$ 5,00).
- 1 litro: Coca-Cola (R$ 10,00), Coca-Cola Zero (R$ 10,00).
- 2 litros: Coca-Cola (R$ 15,00), Coca-Cola Zero (R$ 15,00), Pepsi Twist Black (R$ 12,00), Pepsi Tradicional (R$ 12,00), Pepsi Black Zero (R$ 12,00), Guaraná Antarctica (R$ 12,00), Guaraná Antarctica Zero (R$ 12,00), Rio Branco Abacaxi (R$ 10,00), Rio Branco Guaraná (R$ 10,00).
- Águas e tônica: Água Tônica 350 ml (R$ 5,00), Água com gás 500 ml (R$ 4,00), Água sem gás 500 ml (R$ 4,00).

**Antes da publicação comercial, conferir a grafia dos produtos, os volumes, os valores e a disponibilidade diretamente com a equipe.** A arte foi usada como fonte, mas não confirma se houve alteração posterior de preços.

## Informações operacionais usadas no protótipo

- Atendimento de segunda a sábado; domingo fechado.
- Entregas das 11h às 14h; pedidos podem ser solicitados antecipadamente.
- Toda solicitação depende de confirmação manual da equipe pelo WhatsApp.
- Santo Inácio: taxa informada de R$ 3,00, fixa em qualquer distância dentro da cidade.
- Condomínio Oasis: taxa informada de R$ 5,00.
- Santa Inês: região ainda a confirmar; não há taxa definitiva cadastrada.
- PIX: equipe envia a chave após conferir e confirmar a solicitação.
- Cartão no delivery: maquininha levada até o cliente.
- Dinheiro: perguntar se precisa de troco e para qual valor.
- Retirada e consumo no restaurante são opções do fluxo; meios de pagamento específicos dessas modalidades ainda precisam ser validados.
- Solicitações de mesa e de produtos antecipados dependem de confirmação.

## WhatsApp de teste

Número configurado conforme informado para teste: `+55 44 9711-2514` (formato armazenado como `554497112514`). O protótipo prepara uma mensagem identificada como teste e abre o WhatsApp; nada é enviado automaticamente. Confirmar se o número está escrito corretamente e se possui WhatsApp antes de qualquer uso real. Não usar dados reais de clientes durante a demonstração.

## Dados ainda pendentes

- Cardápio completo e atualizado de alimentos, incluindo nomes, descrições, tamanhos, adicionais e preços.
- Confirmação dos preços P/M/G da feijoada e correspondência das descrições dos kits.
- Fotografias próprias dos alimentos e bebidas, caso a Zero Grau queira substituir as ilustrações e cartazes.
- Endereço de referência configurado no site: Av. Raposo Tavares, 1220 — Centro, Santo Inácio–PR, 86650-000. Confirmar o ponto exato diretamente com a equipe antes de uso comercial.
- Confirmação da taxa e atendimento em Santa Inês.
- Número oficial de contato e confirmação do número utilizado no teste.
- Condições de pagamento para retirada e consumo no salão.
- Política definitiva de cancelamentos, reclamações e reembolsos, revisada antes de publicação.
- Identificação empresarial e informações de privacidade necessárias para uma versão operacional.

## Limitações intencionais

Este é um protótipo front-end. Não possui backend, disponibilidade em tempo real, roteirização, agenda real de mesas, processamento de pagamentos ou confirmação automática. O carrinho é demonstrativo e a equipe não recebe pedidos por integração administrativa.

Os itens sem cardápio oficial completo permanecem exemplos claramente identificados. As bebidas e a feijoada foram transcritas das artes fornecidas, mas precisam de conferência final antes de serem tratadas como preços comerciais atuais.

## GitHub e publicação

O código pode ser mantido em um repositório GitHub. Como o GitHub Pages não deve ser usado para hospedar um site comercial cujo objetivo seja facilitar pedidos/transações, esta versão é entregue para avaliação local e futura hospedagem em um serviço que autorize expressamente esse uso. Não publique uma operação comercial pelo GitHub Pages.


## Evolução técnica (branch feat/zero-grau-auditoria-ux)

Configuração pública, catálogo e regras de agenda ficam separados em \`js/config.js\`, \`js/products.js\` e \`js/availability.js\`. A interface permanece em HTML, CSS e JavaScript sem dependências de runtime.

A janela de 11h–14h aplica-se somente ao delivery. Domingo permanece fechado; feijoada requer sábado; datas e horários passados são bloqueados. Retirada e consumo no local não herdam o horário do delivery e dependem de confirmação da equipe. A escolha de mesa é única e a taxa de entrega aparece uma vez na revisão.

O rascunho do formulário e do carrinho é guardado no `sessionStorage` da aba atual, com expiração após 12 horas. Foi incluído mapa e link para a referência na Av. Raposo Tavares, 1220, Centro, Santo Inácio–PR. Telefone e WhatsApp oficiais permanecem pendentes; o número anterior segue exclusivo para teste.

Alimentos genéricos permanecem como exemplos demonstrativos. Bebidas e feijoada foram transcritas de artes e ainda precisam ser conferidas pela equipe. Não foram adicionados backend, pagamentos ou confirmação automática.

Com Node.js 20+, execute \`npm run check\` e \`npm test\`. Esses testes não substituem validação manual de acessibilidade ou auditoria formal WCAG 2.2 AA.


## Publicação comercial em hospedagem compatível

Este repositório inclui `netlify.toml` para publicar o HTML/CSS/JavaScript da raiz sem etapa de compilação. Para preparar a publicação:

1. Conecte o repositório GitHub à conta Netlify do estabelecimento.
2. Selecione a branch `feat/zero-grau-auditoria-ux` para validar esta versão em uma URL de prévia.
3. Deixe o comando de build vazio e o diretório de publicação como `.`.
4. Revise a prévia e confirme os dados comerciais antes de definir a branch de produção.
5. Mantenha a conta de hospedagem e o domínio sob controle do responsável pelo estabelecimento.

A conexão e a autorização da conta Netlify são etapas externas que não foram realizadas por este repositório. O GitHub Pages não deve hospedar esta operação comercial, conforme os limites oficiais do próprio GitHub.
