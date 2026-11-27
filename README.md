# Resumo EDA — Guia de Prova

Site didático e responsivo com o conteúdo do caderno de **Estrutura de Dados e Algoritmos**, organizado para revisão de prova.

🔗 **Acesso online:** https://dettmann32.github.io/resumo-eda/

## Conteúdo

O material foi dividido em dois bimestres, conforme solicitado:

### 1º Bimestre
Ponteiros · Ponteiro para ponteiro · Estrutura dinâmica e alocação · TAD · Complexidade e Big O · Lista sequencial · Lista encadeada · Pilha · Problema da celebridade · Fila · Tabela Hash

### 2º Bimestre (a partir de Árvores Binárias)
Roteiro de estudos · Árvores binárias (conceitos, tipos e fórmulas) · Caminhamento em árvores · ABB · AVL · Rotações AVL · Ordenação (Bubble, Insertion, Selection, Quick e Merge Sort) · Busca sequencial e binária

## Laboratórios visuais (novo)

O 2º bimestre ganhou **11 demonstrações interativas** que funcionam no celular:

- 🌳 **Árvores:** nível × altura e os quatro caminhamentos (pré, em, pós-ordem e por níveis), com a sequência de visitas sendo construída passo a passo.
- 🔎 **ABB:** busca de valores existentes e ausentes e inserção de uma nova folha, com o caminho de comparações destacado.
- ⚖️ **Balanceamento AVL:** os quatro casos (LL, LR, RR e RL) animados, com o fator de balanceamento de cada nó e cada rotação separada — inclusive as duas etapas das rotações duplas.
- 📊 **Ordenação:** Bubble, Insertion, Selection, Quick e Merge sobre o mesmo vetor, com comparações, movimentos, pivô, chave e parte já ordenada marcados. Há um laboratório comparativo na visão geral e um específico em cada algoritmo.
- 🔍 **Busca:** sequencial × binária, inclusive quando o valor não existe, mostrando o intervalo descartado a cada comparação.

Cada laboratório tem botões grandes de toque (‹, ▶, ›, ↺), troca de exemplo por abas e suporte às setas do teclado.

## Funcionalidades

- 📱 **Mobile-first**: layout pensado para celular, com navegação por abas, índice de tópicos, alvos de toque ampliados e gráficos que escalam com a largura da tela.
- 🔍 **Busca** por qualquer palavra-chave do conteúdo.
- 📝 **Modo prova**: esconde explicações, código e laboratórios, mantendo só definições, fórmulas, tabelas e dicas.
- ✅ **Progresso**: marque os tópicos estudados (salvo no `localStorage` do navegador).
- 🌙 **Tema claro/escuro**.
- 📄 Link para o caderno original em PDF.

## Estrutura

```
├── index.html   # estrutura da página
├── styles.css   # estilos mobile-first (inclui os laboratórios)
├── visuais.js   # motores dos laboratórios interativos
├── app.js       # conteúdo didático + interações
├── Caderno.pdf  # material original
└── README.md
```

## Publicação

Site estático hospedado no GitHub Pages a partir do branch `main`.
