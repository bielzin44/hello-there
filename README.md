# Enfermagem para Concursos

Adaptação da landing page do Refrigerista, preservando a estrutura React/TanStack Start/Vite, na branch enfermagem-concursos. O produto inclui 120 mapas mentais em 3 PDFs (16 módulos) e 4 bônus confirmados. Preço anunciado: R$ 14,90, pagamento único.

## Desenvolvimento

```sh
npm install
npm run dev
npm run test
npm run build
```

## Antes de publicar

- Adicione as 14 imagens reais das apostilas na pasta public/images/enfermagem, usando os nomes mapa-1, mapa-2, mapa-3, memoria, pegadinhas, casos e questoes, cada um com os sufixos -cover.webp e -sample.webp.
- Cadastre o produto de Enfermagem na Cakto, confirme o preço final do comprador (R$ 14,90), a entrega dos sete PDFs e configure VITE_CAKTO_ENFERMAGEM_URL com o checkout público correto. Sem esse link, a compra permanece desabilitada; nenhum checkout de Refrigerista é usado.
- Revise tecnicamente os materiais educacionais antes de vender e confira a entrega.
- Rode os testes e o build; confira as imagens e o checkout no preview.
- O plano de revisão em sete dias não está anunciado por ainda não ter sido confirmado como concluído.

A branch main permanece com a versão original de Refrigerista. Não mescle sem confirmar que deseja substituir a página atual de vendas.
