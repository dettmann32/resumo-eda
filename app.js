/* ============================================================
   Resumo EDA — conteúdo didático + interações
   ============================================================ */

/* ---------- Construtores de bloco ---------- */
const p = (x) => ({ t: 'p', x });
const def = (x) => ({ t: 'def', x });
const ana = (x) => ({ t: 'ana', x });
const tip = (x) => ({ t: 'tip', x });
const warn = (x) => ({ t: 'warn', x });
const erro = (x) => ({ t: 'erro', x });
const h = (x) => ({ t: 'h', x });
const lista = (x) => ({ t: 'lista', x });
const passos = (x) => ({ t: 'passos', x });
const check = (x) => ({ t: 'check', x });
const tabela = (head, rows, note = '') => ({ t: 'tabela', head, rows, note });
const code = (ling, x) => ({ t: 'code', ling, x });
const diag = (x, note = '') => ({ t: 'diag', x, note });
const formula = (x, note = '') => ({ t: 'formula', x, note });
const visual = (id, titulo, legenda = '', opts = {}) => ({ t: 'visual', id, titulo, legenda, opts });

/* ---------- Conteúdo ---------- */
const DADOS = [
  /* =========================================================
     1º BIMESTRE
     ========================================================= */
  {
    id: 'b1',
    nome: '1º Bimestre',
    topicos: [
      {
        id: 'ponteiros',
        titulo: 'Ponteiros',
        resumo: 'Uma variável que guarda o endereço de memória de outra variável.',
        tags: ['C', 'Memória', 'Base'],
        blocos: [
          def('<strong>Ponteiro</strong> é uma variável que armazena o <strong>endereço de memória</strong> de outra variável. Em vez de guardar o valor, ele guarda “onde o valor está”.'),
          ana('Pense no ponteiro como um <strong>papel com o endereço de uma casa</strong>: o papel não é a casa, mas diz onde ela fica. Com o endereço você consegue ir até lá e mudar o que estiver dentro.'),
          h('Símbolos que você precisa dominar'),
          tabela(
            ['Símbolo', 'O que faz', 'Exemplo'],
            [
              ['<code>&amp;</code>', 'Pega o <strong>endereço</strong> da variável', '<code>&amp;numero</code> → endereço de numero'],
              ['<code>*</code> na declaração', 'Indica que a variável é um <strong>ponteiro</strong>', '<code>int *p;</code>'],
              ['<code>*p</code> no uso', '<strong>Desreferencia</strong>: acessa o valor no endereço apontado', '<code>*p = 50;</code> altera <code>numero</code>'],
            ]
          ),
          h('Exemplo básico'),
          code('C', `int numero = 10;
int *p = &numero;   // p guarda o endereço de numero

*p = 50;            // altera o valor de numero para 50

printf("%d", numero); // 50
printf("%p", p);      // endereço de memoria`),
          erro('Cuidado: <code>*p</code> sem inicialização (ou apontando para <code>NULL</code>) causa erro de execução. Sempre inicialize o ponteiro antes de desreferenciar.'),
          tip('Frase da prova: “<strong>&amp;</strong> pega o endereço; <strong>*</strong> segue o endereço”. Se <code>p</code> aponta para <code>numero</code>, então <code>*p</code> é o próprio <code>numero</code>.'),
        ],
      },

      {
        id: 'ponteiro-ponteiro',
        titulo: 'Ponteiro para ponteiro',
        resumo: 'Um ponteiro que guarda o endereço de outro ponteiro (ponteiro duplo).',
        tags: ['C', 'Memória', 'Funções'],
        blocos: [
          def('<strong>Ponteiro duplo</strong> (<code>**</code>) é uma variável que armazena o endereço de memória de <strong>outro ponteiro</strong>. Enquanto <code>*p</code> guarda o endereço de uma variável comum, <code>**q</code> guarda o endereço do “papel” onde o primeiro endereço foi anotado.'),
          ana('Se <code>p</code> é o papel com o endereço da casa, <code>q</code> é o papel com o endereço <strong>do primeiro papel</strong>. Para chegar ao valor você precisa seguir dois endereços: <code>**q</code>.'),
          h('Visualização da memória'),
          diag(`Variável   Endereço   Valor guardado   Significado
  x         0x100       10            inteiro comum
  p         0x200       0x100         endereço de x
  q         0x300       0x200         endereço de p

  q   → 0x200   (endereço de p)
 *q   → 0x100   (conteúdo de p = endereço de x)
**q   → 10      (conteúdo do endereço 0x100)`),
          code('C', `int x = 10;
int *p = &x;    // p guarda endereço de x
int **q = &p;   // q guarda endereço de p

printf("%d", **q); // 10`),
          h('Onde isso aparece na prática'),
          lista([
            '<strong>Modificar um ponteiro dentro de uma função:</strong> passar <code>int **ptr</code> permite que a função mude para onde o ponteiro original aponta (inserir no início de lista, alocar memória em função auxiliar).',
            '<strong>Matrizes dinâmicas:</strong> <code>int **matriz</code> é um vetor de ponteiros, em que cada posição aponta para uma linha.',
            '<strong>Vetor de strings:</strong> <code>char *argv[]</code> / <code>char **argv</code> na função <code>main()</code>.',
          ]),
          code('C', `void aloca_inteiro(int **ptr) {
    *ptr = malloc(sizeof(int));  // muda o ponteiro da função chamadora
    **ptr = 42;                  // escreve na memória alocada
}`),
          tip('Regra dos asteriscos: com <code>int **q</code>, <code>q</code> é endereço de <code>p</code>, <code>*q</code> é <code>p</code> (endereço de <code>x</code>) e <code>**q</code> é <code>x</code> (o valor 10).'),
        ],
      },

      {
        id: 'estrutura-dinamica',
        titulo: 'Estrutura dinâmica e alocação',
        resumo: 'Estrutura cujo tamanho pode mudar durante a execução, usando heap e ponteiros.',
        tags: ['C', 'Heap', 'malloc'],
        blocos: [
          def('<strong>Estrutura dinâmica</strong> é aquela cujo tamanho pode ser definido ou alterado <strong>durante a execução</strong> do programa. Usa memória <strong>heap</strong>, alocação dinâmica e ponteiros.'),
          h('Características'),
          check([
            'O tamanho pode aumentar ou diminuir em tempo de execução.',
            'Utiliza memória <strong>heap</strong> (e não a pilha de chamadas de função).',
            'Geralmente usa ponteiros para controlar os dados.',
            'Permite uso mais flexível e eficiente da memória.',
            'É obrigatório liberar a memória com <code>free()</code>.',
          ]),
          h('As quatro funções da alocação'),
          tabela(
            ['Função', 'O que faz'],
            [
              ['<code>malloc(n)</code>', 'Aloca <code>n</code> bytes <strong>sem inicializar</strong> (lixo de memória).'],
              ['<code>calloc(n, tam)</code>', 'Aloca e <strong>zera</strong> todos os bytes.'],
              ['<code>realloc(p, n)</code>', '<strong>Redimensiona</strong> uma área já alocada (pode mover o bloco).'],
              ['<code>free(p)</code>', '<strong>Libera</strong> a memória alocada.'],
            ]
          ),
          code('C', `int *p = malloc(5 * sizeof(int));  // 5 inteiros
if (p == NULL) { /* falha na alocação */ }

// usar p...

free(p);   // devolve a memória ao sistema`),
          erro('<strong>Vazamento de memória (memory leak):</strong> esquecer o <code>free()</code>. Depois de liberar, o ponteiro fica “pendurado” (dangling): não use mais <code>p</code> sem antes atribuir algo a ele.'),
          tip('Sempre some <code>sizeof(tipo)</code> no <code>malloc</code> e sempre teste se retornou <code>NULL</code>. Regra de ouro: <strong>todo malloc tem um free correspondente</strong>.'),
        ],
      },

      {
        id: 'tad',
        titulo: 'TAD — Tipo Abstrato de Dados',
        resumo: 'Dados + operações + abstração: o usuário usa sem conhecer a implementação.',
        tags: ['C', 'Abstração', '.h/.c'],
        blocos: [
          def('<strong>TAD</strong> é um tipo definido pelo usuário que determina <strong>quais dados</strong> serão armazenados e <strong>quais operações</strong> podem ser feitas sobre eles. A ideia central é a <strong>abstração</strong>: o usuário sabe <em>o que</em> fazer, mas não <em>como</em> foi implementado.'),
          formula('TAD = dados + operações + abstração'),
          h('Divisão em arquivos'),
          tabela(
            ['Arquivo', 'Papel', 'Conteúdo'],
            [
              ['<code>.h</code>', '<strong>Interface</strong> (manual de uso)', 'Protótipos das funções públicas e tipo opaco.'],
              ['<code>.c</code>', '<strong>Implementação</strong> (como funciona)', 'A struct concreta e o corpo das funções.'],
            ]
          ),
          code('C', `/* ponto.h — interface */
#ifndef PONTO_H
#define PONTO_H

typedef struct ponto Ponto;   // tipo opaco: esconde a struct

Ponto* ponto_criar(float x, float y);
void   ponto_liberar(Ponto *p);
float  ponto_obter_x(Ponto *p);
float  ponto_obter_y(Ponto *p);
void   ponto_atribuir(Ponto *p, float x, float y);

#endif`),
          code('C', `/* ponto.c — implementação */
#include <stdlib.h>
#include "ponto.h"

struct ponto {          // definição concreta, oculta do usuário
    float x;
    float y;
};

Ponto* ponto_criar(float x, float y) {
    Ponto *p = malloc(sizeof(Ponto));
    if (p != NULL) { p->x = x; p->y = y; }
    return p;
}

void ponto_liberar(Ponto *p) { free(p); }`),
          tip('<code>typedef struct ponto Ponto;</code> no <code>.h</code> cria o <strong>tipo opaco</strong>: quem inclui o cabeçalho sabe que <code>Ponto</code> existe, mas não consegue acessar <code>x</code> e <code>y</code> diretamente. Isso é encapsulamento.'),
        ],
      },

      {
        id: 'complexidade',
        titulo: 'Complexidade de algoritmo e Big O',
        resumo: 'Mede como o custo (tempo/espaço) cresce conforme o tamanho n da entrada.',
        tags: ['Análise', 'Big O'],
        blocos: [
          def('<strong>Complexidade</strong> analisa a quantidade de recursos necessários: <strong>tempo</strong> (nº de operações) e <strong>espaço</strong> (memória usada). Serve para comparar algoritmos e prever o comportamento com entradas grandes.'),
          h('Melhor, médio e pior caso'),
          lista([
            '<strong>Melhor caso:</strong> situação mais favorável.',
            '<strong>Caso médio:</strong> comportamento esperado para uma entrada comum.',
            '<strong>Pior caso:</strong> situação mais desfavorável — é o que a <strong>notação Big O</strong> normalmente representa.',
          ]),
          h('Principais classes de complexidade'),
          tabela(
            ['Big O', 'Nome', 'Exemplo'],
            [
              ['<code>O(1)</code>', 'Constante', 'Acessar uma posição de vetor'],
              ['<code>O(log n)</code>', 'Logarítmica', 'Busca binária'],
              ['<code>O(n)</code>', 'Linear', 'Percorrer um vetor'],
              ['<code>O(n log n)</code>', 'Linearítmica', 'Merge Sort'],
              ['<code>O(n²)</code>', 'Quadrática', 'Bubble Sort'],
              ['<code>O(2ⁿ)</code>', 'Exponencial', 'Alguns algoritmos recursivos'],
            ]
          ),
          h('Como descobrir na prática'),
          code('C', `for (int i = 0; i < n; i++)      // executa ~n vezes
    printf("%d\\n", i);          //   → O(n)

for (int i = 0; i < n; i++)      // n × n
    for (int j = 0; j < n; j++)  //   → O(n²)
        printf("%d %d\\n", i, j);`),
          formula('O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ)', 'ordem crescente de “custo” — da mais eficiente para a menos eficiente'),
          tip('Na prova, <strong>ignore constantes e termos de menor ordem</strong>: <code>3n² + 10n + 5</code> é <code>O(n²)</code>. Conte os <strong>los</strong> aninhados: 1 laço → <code>n</code>, 2 laços → <code>n²</code>, dividir pela metade → <code>log n</code>.'),
        ],
      },

      {
        id: 'lista-sequencial',
        titulo: 'Lista sequencial (contígua)',
        resumo: 'Elementos em posições adjacentes de memória; acesso direto por índice.',
        tags: ['Listas', 'Array', 'O(1)/O(n)'],
        blocos: [
          def('<strong>Lista sequencial</strong> (ou contígua) armazena os elementos em <strong>posições adjacentes de memória</strong>, um logo após o outro. Por isso o acesso a qualquer posição é direto.'),
          formula('Endereço = Endereço Base + (Índice × Tamanho do Elemento)', 'por isso acessar v[i] é O(1)'),
          h('Duas formas de alocação'),
          tabela(
            ['Forma', 'Característica'],
            [
              ['<strong>Estática</strong>', 'Tamanho máximo definido em tempo de compilação: <code>int v[3];</code>'],
              ['<strong>Dinâmica</strong>', 'Tamanho definido em tempo de execução com <code>malloc()</code> e redimensionado com <code>realloc()</code>.'],
            ]
          ),
          h('Inserção: precisa abrir espaço'),
          ana('Imagine uma fila de cadeiras: para sentar alguém no meio, todos à direita precisam se levantar e deslocar uma cadeira para a direita. Por isso é <code>O(n)</code>.'),
          code('C', `int inserir(int v[], int *qtd, int tam_max, int elem, int pos) {
    if (*qtd >= tam_max) return 0;          // lista cheia
    if (pos < 0 || pos > *qtd) return 0;    // posição inválida

    for (int i = *qtd; i > pos; i--)        // de trás para frente!
        v[i] = v[i - 1];                    // abre o espaço

    v[pos] = elem;
    (*qtd)++;
    return 1;
}`),
          h('Remoção: precisa fechar o buraco'),
          code('C', `int remover(int v[], int *qtd, int pos) {
    if (*qtd == 0) return 0;                // lista vazia
    if (pos < 0 || pos >= *qtd) return 0;

    for (int i = pos; i < *qtd - 1; i++)    // da esquerda para direita
        v[i] = v[i + 1];                    // cobre a lacuna

    (*qtd)--;
    return 1;
}`),
          h('Complexidade'),
          tabela(
            ['Operação', 'Início / Meio', 'Final', 'Por quê?'],
            [
              ['Acesso por índice', '<code>O(1)</code>', '<code>O(1)</code>', 'Cálculo direto pelo endereço base.'],
              ['Inserção', '<code>O(n)</code>', '<code>O(1)</code>', 'Desloca elementos à direita no início/meio.'],
              ['Remoção', '<code>O(n)</code>', '<code>O(1)</code>', 'Desloca elementos à esquerda no início/meio.'],
            ]
          ),
          erro('Erros clássicos de borda: inserir em lista cheia (<code>qtd == tam_max</code>) e remover de lista vazia (<code>qtd == 0</code>).'),
          tip('Decore a direção dos deslocamentos: <strong>inserir = de trás para frente</strong> (i decresce); <strong>remover = da frente para trás</strong> (i cresce). Assim você não sobrescreve nenhum valor.'),
        ],
      },

      {
        id: 'lista-encadeada',
        titulo: 'Lista encadeada',
        resumo: 'Nós espalhados na memória, ligados por ponteiros; inserir/remover é O(1) com ponteiros diretos.',
        tags: ['Listas', 'Nós', 'Ponteiros'],
        blocos: [
          def('<strong>Lista encadeada</strong> não ocupa posições adjacentes: cada elemento é um <strong>nó</strong> que guarda o valor <em>e</em> o endereço do próximo nó. A ligação entre eles é feita por ponteiros.'),
          ana('É como uma <strong>caça ao tesouro</strong>: cada pista (nó) diz onde fica a próxima. Os papéis podem estar em qualquer lugar da sala, mas a ordem é definida pelas pistas.'),
          h('Tipos de lista encadeada'),
          tabela(
            ['Tipo', 'Característica'],
            [
              ['<strong>Simplesmente encadeada</strong>', 'Cada nó aponta só para o <strong>próximo</strong>.'],
              ['<strong>Duplamente encadeada</strong>', 'Cada nó guarda o <strong>anterior</strong> e o <strong>próximo</strong> — navega nos dois sentidos.'],
              ['<strong>Circular</strong>', 'O último nó aponta de volta para o <strong>primeiro</strong>, formando um ciclo.'],
            ]
          ),
          h('Estrutura com cabeçalho'),
          code('C', `typedef struct no {
    int valor;
    struct no *proximo;
} No;

typedef struct {
    No *inicio;     // primeiro nó
    No *fim;        // último nó → inserção no fim em O(1)
    int tamanho;    // quantidade de elementos
} ListaEncadeada;

void inicializar(ListaEncadeada *l) {
    l->inicio = NULL;
    l->fim = NULL;
    l->tamanho = 0;
}`),
          ana('O <strong>cabeçalho</strong> é como a “capa do caderno”: guarda metadados (início, fim, tamanho). Com ele, inserir no fim custa <code>O(1)</code>, sem precisar percorrer a lista.'),
          h('Complexidade'),
          tabela(
            ['Operação', 'Cenário', 'Complexidade'],
            [
              ['Inserção', 'No início/fim com ponteiros diretos', '<code>O(1)</code>'],
              ['Remoção', 'No início', '<code>O(1)</code>'],
              ['Remoção', 'No meio/fim (precisa localizar)', '<code>O(n)</code>'],
              ['Busca', 'Elemento é o primeiro', '<code>O(1)</code>'],
              ['Busca', 'Último elemento ou ausente', '<code>O(n)</code>'],
            ]
          ),
          tip('Comparação que cai na prova: <strong>sequencial</strong> ganha no <strong>acesso</strong> (<code>O(1)</code>), <strong>encadeada</strong> ganha na <strong>inserção/remoção entre posições</code> (<code>O(1)</code> com ponteiro, sem deslocar nada).'),
        ],
      },

      {
        id: 'pilha',
        titulo: 'Pilha (LIFO)',
        resumo: 'O último que entra é o primeiro que sai. Push e pop no topo, sempre em O(1).',
        tags: ['Pilha', 'LIFO', 'Push/Pop'],
        blocos: [
          def('<strong>Pilha</strong> é uma estrutura linear que segue o princípio <strong>LIFO</strong> (Last-In, First-Out — “o último que entra é o primeiro que sai”). Toda alteração e consulta acontece exclusivamente pelo <strong>topo</strong>.'),
          ana('Pense numa <strong>pilha de pratos</strong>: você coloca um prato novo em cima e só consegue tirar o de cima. O primeiro prato da pilha fica no fundo (base).'),
          diag(`Topo ↑   [ 30 ]  ← push e pop acontecem aqui
          [ 20 ]
          [ 10 ]
Base ↓   [  5 ]  ← primeiro elemento inserido`),
          h('Operações obrigatórias e auxiliares'),
          tabela(
            ['Operação', 'O que faz', 'Complexidade'],
            [
              ['<strong>Push</strong>', 'Empilha (insere no topo)', '<code>O(1)</code>'],
              ['<strong>Pop</strong>', 'Desempilha (remove do topo)', '<code>O(1)</code>'],
              ['<strong>Peek / Top</strong>', 'Consulta o topo sem remover', '<code>O(1)</code>'],
              ['<strong>Pilha vazia</strong>', 'Verifica se não há elementos', '<code>O(1)</code>'],
              ['Busca de um valor qualquer', 'Desempilha até achar (com pilha auxiliar)', '<code>O(n)</code>'],
            ]
          ),
          h('Implementação sequencial'),
          code('C', `#define TAM_MAX 100

typedef struct {
    int itens[TAM_MAX];
    int topo;              // -1 = pilha vazia
} PilhaSequencial;

void inicializar(PilhaSequencial *p) { p->topo = -1; }

int push(PilhaSequencial *p, int valor) {
    if (p->topo == TAM_MAX - 1) return 0;  // Overflow
    p->itens[++p->topo] = valor;
    return 1;
}

int pop(PilhaSequencial *p, int *valor) {
    if (p->topo == -1) return 0;           // Underflow
    *valor = p->itens[p->topo--];
    return 1;
}`),
          h('Implementação dinâmica'),
          code('C', `typedef struct No {
    int dado;
    struct No *proximo;
} No;

typedef struct { No *topo; } PilhaDinamica;

int push(PilhaDinamica *p, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return 0;
    novo->dado = valor;
    novo->proximo = p->topo;  // novo aponta pro antigo topo
    p->topo = novo;           // topo passa a ser o novo nó
    return 1;
}

int pop(PilhaDinamica *p, int *valor) {
    if (p->topo == NULL) return 0;        // Underflow
    No *temp = p->topo;
    *valor = temp->dado;
    p->topo = p->topo->proximo;
    free(temp);                           // libera o nó
    return 1;
}`),
          erro('<strong>Overflow</strong> = pilha cheia (<code>topo == TAM_MAX - 1</code>). <strong>Underflow</strong> = pilha vazia (<code>topo == -1</code> ou <code>NULL</code>). Sempre verifique antes de push/pop.'),
          tip('Na pilha dinâmica, o <code>push</code> liga o novo nó <strong>ao antigo topo</strong> e depois atualiza o topo. No <code>pop</code>, guarde o nó em <code>temp</code>, avance o topo e só então dê <code>free</code>.'),
        ],
      },

      {
        id: 'celebridade',
        titulo: 'Problema da celebridade',
        resumo: 'Eliminar candidatos com uma pilha resolve em O(n) o que seria O(n²).',
        tags: ['Pilha', 'Algoritmo', 'O(n)'],
        blocos: [
          def('Uma pessoa é <strong>celebridade</strong> se: (1) <strong>não conhece ninguém</strong> na festa e (2) <strong>é conhecida por todas</strong> as outras pessoas. Temos a função <code>conhece(A, B)</code> que responde se A conhece B.'),
          h('Por que usar pilha?'),
          tabela(
            ['Abordagem', 'Complexidade'],
            [
              ['Bruta (testar todas as combinações)', '<code>O(n²)</code>'],
              ['Com pilha (elimina 1 candidato por comparação)', '<code>O(n)</code>'],
            ]
          ),
          h('Passo a passo'),
          passos([
            '<strong>Empilhe</strong> todas as n pessoas (de 0 a n−1).',
            '<strong>Fase de eliminação:</strong> enquanto houver mais de 1 pessoa, desempilhe duas (A e B) e pergunte <code>conhece(A, B)</code>:',
            'Se <strong>A conhece B</strong> → A não pode ser celebridade. <strong>Descarte A</strong> e reempilhe B.',
            'Se <strong>A não conhece B</strong> → B não pode ser celebridade. <strong>Descarte B</strong> e reempilhe A.',
            '<strong>Verificação final:</strong> com 1 candidato na pilha, confirme que ele não conhece ninguém e que todos o conhecem. Se passar, é a celebridade.',
          ]),
          ana('A lógica é <strong>eliminação por eliminação</strong>: cada pergunta descarta exatamente uma pessoa, então com n−1 perguntas sobra no máximo um candidato — daí o <code>O(n)</code>.'),
          erro('A fase final é <strong>obrigatória</strong>: se ninguém for celebridade, o último candidato ainda passa pela eliminação, mas falha na verificação.'),
          tip('Decore a regra: <strong>“quem conhece, cai; quem não é conhecido, cai”</strong>. A = conhece B → A fora. A não conhece B → B fora.'),
        ],
      },

      {
        id: 'fila',
        titulo: 'Fila (FIFO)',
        resumo: 'O primeiro que entra é o primeiro que sai. Enqueue no fim, dequeue no início.',
        tags: ['Fila', 'FIFO', 'Circular'],
        blocos: [
          def('<strong>Fila</strong> é uma estrutura linear que segue o princípio <strong>FIFO</strong> (First-In, First-Out — “o primeiro que entra é o primeiro que sai”). As inserções acontecem no <strong>fim</strong> (<em>rear/tail</em>) e as remoções no <strong>início</strong> (<em>front/head</em>).'),
          ana('É a <strong>fila do banco</strong>: quem chega primeiro é atendido primeiro. Ninguém pode “furar” a fila.'),
          diag(`Saída (front) ←  [ 10 ][ 20 ][ 30 ]  ← entrada (rear)
                  dequeue            enqueue`),
          h('Operações'),
          tabela(
            ['Operação', 'O que faz', 'Complexidade'],
            [
              ['<strong>Enqueue</strong>', 'Insere no fim da fila', '<code>O(1)</code>'],
              ['<strong>Dequeue</strong>', 'Remove do início da fila', '<code>O(1)</code>'],
              ['<strong>Peek / Front</strong>', 'Consulta o primeiro sem remover', '<code>O(1)</code>'],
              ['Busca de um valor', 'Desenfileira até achar (fila auxiliar)', '<code>O(n)</code>'],
            ]
          ),
          h('Tipos de fila'),
          lista([
            '<strong>Fila simples:</strong> inserção no fim, remoção no início.',
            '<strong>Fila circular:</strong> reaproveita as posições vagas com o operador <code>%</code> — evita “falsa cheia”.',
            '<strong>Fila de prioridade:</strong> o elemento de maior prioridade sai primeiro, independente da ordem de chegada (geralmente implementada com <em>heap</em>).',
          ]),
          h('Fila circular: o problema do array simples'),
          ana('Se avançarmos só o índice <code>inicio</code> a cada dequeue, o começo do vetor fica inutilizado e a fila parece cheia mesmo com poucos elementos. A solução é tratar o vetor como um <strong>círculo</strong>, voltando ao índice 0 com <code>fim = (fim + 1) % capacidade</code>.'),
          code('C', `typedef struct {
    int *dados;
    int inicio, fim;      // fim = primeira posição livre
    int quantidade, capacidade;
} FilaCircular;

int enqueue(FilaCircular *f, int valor) {
    if (f->quantidade == f->capacidade) return 0; // Overflow
    f->dados[f->fim] = valor;
    f->fim = (f->fim + 1) % f->capacidade;        // volta ao 0
    f->quantidade++;
    return 1;
}

int dequeue(FilaCircular *f, int *valor) {
    if (f->quantidade == 0) return 0;             // Underflow
    *valor = f->dados[f->inicio];
    f->inicio = (f->inicio + 1) % f->capacidade;
    f->quantidade--;
    return 1;
}`),
          h('Fila dinâmica (lista encadeada)'),
          code('C', `typedef struct {
    No *inicio;   // primeiro a sair
    No *fim;      // último inserido
    int quantidade;
} FilaDinamica;

int enqueue(FilaDinamica *f, int valor) {
    No *novo = malloc(sizeof(No));
    if (novo == NULL) return 0;
    novo->dado = valor;
    novo->proximo = NULL;
    if (f->quantidade == 0) f->inicio = novo;
    else f->fim->proximo = novo;
    f->fim = novo;
    f->quantidade++;
    return 1;
}`),
          erro('Ao remover na fila dinâmica, se <code>inicio</code> virar <code>NULL</code>, ajuste também <code>fim = NULL</code> — e não esqueça o <code>free(temp)</code>.'),
          tip('Pilha vs fila: <strong>pilha = LIFO</strong> (topo; push/pop) · <strong>fila = FIFO</strong> (início/fim; enqueue/dequeue). As duas têm <code>O(1)</code> nas operações principais e <code>O(n)</code> na busca.'),
        ],
      },

      {
        id: 'tabela-hash',
        titulo: 'Tabela Hash (dispersão)',
        resumo: 'Transforma chave em índice para acesso direto O(1); trata colisões por encadeamento ou sondagem.',
        tags: ['Hash', 'Colisão', 'O(1)'],
        blocos: [
          def('<strong>Tabela Hash</strong> organiza dados por meio de uma <strong>função hash h(C)</strong> que transforma uma chave <code>C</code> em um índice válido da tabela. O objetivo é acesso direto em <strong>O(1)</strong> — modelo ideal aproximado na prática.'),
          h('Componentes e propriedades'),
          lista([
            '<strong>Tabela:</strong> vetor de tamanho finito com <code>b</code> entradas (depósitos).',
            '<strong>Função hash h(C):</strong> regra que mapeia a chave para um índice (ex.: <code>C % b</code>).',
            '<strong>Ausência de ordem:</strong> não há ordem física — não dá para imprimir em ordem de chave nem achar a menor/maior facilmente.',
            '<strong>Colisão:</strong> acontece quando <code>h(C1) = h(C2)</code> para chaves diferentes.',
            '<strong>Fator de carga α = n / (b·s):</strong> razão entre elementos e capacidade. Manter perto de <code>0,75</code> preserva a eficiência.',
          ]),
          formula('α = n / (b · s)', 'n = elementos · b = depósitos · s = capacidade de cada depósito'),
          h('Hashing aberto (encadeado / chaining)'),
          def('Cada posição do vetor guarda a <strong>cabeça de uma lista encadeada</strong>. Quando há colisão, o novo nó é inserido no início dessa lista — os elementos ficam <strong>fora do vetor</strong>.'),
          diag(`tabela[0] → NULL
tabela[1] → [ 17 ] → [ 9 ] → NULL     (17 % 8 = 1 e 9 % 8 = 1 → colisão)
tabela[2] → NULL
tabela[3] → [ 27 ] → NULL`),
          tabela(
            ['Operação', 'Complexidade', 'Como faz'],
            [
              ['Inserção', '<code>O(1)</code>', 'Calcula pos, aloca nó e coloca no início da lista.'],
              ['Busca', '<code>O(1)</code> médio / <code>O(n)</code> pior', 'Vai até tabela[pos] e percorre a lista.'],
              ['Remoção', '<code>O(1)</code> médio / <code>O(n)</code> pior', 'Ajusta ponteiros e dá <code>free()</code>.'],
            ]
          ),
          code('C', `#define numEntradas 8

typedef struct _Hash {
    int chave;
    struct _Hash *prox;
} Hash;

typedef Hash* Tabela[numEntradas];

int funcaoHashing(int num) { return num % numEntradas; }

void inserirHash(Tabela tabela, int n) {
    int pos = funcaoHashing(n);
    Hash* novo = malloc(sizeof(Hash));
    novo->chave = n;
    novo->prox = tabela[pos];   // novo aponta pro antigo primeiro
    tabela[pos] = novo;         // novo vira a cabeça
}`),
          h('Hashing fechado (endereçamento aberto)'),
          def('Todos os elementos ficam <strong>dentro do próprio vetor</strong>, sem ponteiros. Em caso de colisão, procura-se outra posição livre na própria tabela (<strong>sondagem</strong>).'),
          lista([
            "<strong>Livre (L):</strong> posição nunca usada.",
            "<strong>Ocupado (O):</strong> posição com chave válida.",
            "<strong>Removido (R):</strong> posição excluída — marca importante para não quebrar a cadeia de sondagem.",
          ]),
          tabela(
            ['Técnica', 'Sequência de saltos', 'Problema'],
            [
              ['<strong>Sondagem linear</strong>', '<code>h(x)+1, h(x)+2, h(x)+3...</code>', 'Agrupamento <strong>primário</strong> (clusters longos).'],
              ['<strong>Sondagem quadrática</strong>', '<code>h(x)+1, h(x)+3, h(x)+6, h(x)+10...</code>', 'Reduz o primário; gera agrupamento <strong>secundário</strong>.'],
            ]
          ),
          code('C', `#define tam 8

typedef struct { int chave; char livre; } Hash;  // L, O ou R
typedef Hash Tabela[tam];

void inserir(Tabela tabela, int n) {           // tentativa linear
    int i = 0;
    int pos = funcaoHashing(n);
    while (i < tam && tabela[(pos+i)%tam].livre != 'L'
                   && tabela[(pos+i)%tam].livre != 'R')
        i++;
    if (i < tam) {
        tabela[(pos+i)%tam].chave = n;
        tabela[(pos+i)%tam].livre = 'O';
    } else printf("\\nTabela cheia!");
}

void remover(Tabela tabela, int n) {
    int posicao = buscar(tabela, n);
    if (posicao < tam) tabela[posicao].livre = 'R';  // não apagar!
}`),
          h('Técnicas de funções hash'),
          check([
            '<strong>Resto da divisão:</strong> <code>h(C) = C mod b</code> — a clássica.',
            '<strong>Meio do quadrado:</strong> eleva ao quadrado e pega os dígitos centrais.',
            '<strong>Desdobramento (folding):</strong> divide a string em blocos e soma os códigos ASCII (shift folding / limit folding).',
            '<strong>Análise de frequência:</strong> escolhe dígitos com distribuição mais uniforme.',
          ]),
          h('Comparativo final'),
          tabela(
            ['Aspecto', 'Hashing aberto', 'Hashing fechado'],
            [
              ['Armazenamento', 'Vetor de ponteiros + listas fora', 'Tudo dentro do vetor'],
              ['Capacidade', 'Pode ter mais elementos que o nº de entradas', 'Limitado a m posições'],
              ['Remoção', '<code>free()</code> no nó', 'Marcar como <code>R</code>'],
              ['Colisão', 'Encadeamento na lista', 'Sondagem linear ou quadrática'],
            ]
          ),
          erro('Em endereçamento aberto, <strong>nunca</strong> marque uma posição removida como “Livre”. Isso quebraria a sequência de sondagem e buscas futuras falhariam. Use <code>R</code>.'),
          tip('Decore a limitação da tabela hash: é excelente para <strong>busca direta</strong> (<code>T ≈ O(1)</code>), mas <strong>não permite</strong> imprimir em ordem, buscar por faixa nem achar a menor/maior chave. Para isso, use árvores.'),
        ],
      },
    ],
  },

  /* =========================================================
     2º BIMESTRE — começa em Árvores Binárias
     ========================================================= */
  {
    id: 'b2',
    nome: '2º Bimestre',
    topicos: [
      {
        id: 'roteiro-b2',
        titulo: 'Roteiro do 2º bimestre',
        resumo: 'Comece pelas árvores, passe pelo balanceamento e termine em ordenação e busca.',
        tags: ['Roteiro', 'Prova'],
        blocos: [
          def('Tudo neste bimestre parte das <strong>árvores</strong>. Domine primeiro o vocabulário (raiz, folha, altura e nível); depois as operações; por fim, compare os algoritmos de ordenação e busca.'),
          passos([
            '<strong>Árvores binárias:</strong> conceitos, tipos e fórmulas de altura.',
            '<strong>Caminhamentos:</strong> pré/em/pós-ordem (DFS) e por níveis (BFS).',
            '<strong>ABB:</strong> propriedade esquerda menor / direita maior; busca, inserção e remoção.',
            '<strong>AVL:</strong> fator de balanceamento e as quatro rotações.',
            '<strong>Ordenação:</strong> trocas, complexidade, estabilidade e memória.',
            '<strong>Busca:</strong> sequencial (qualquer vetor) × binária (somente vetor ordenado).',
          ]),
          tip('Os <strong>laboratórios visuais</strong> aparecem dentro dos tópicos: use ▶ para reproduzir e ‹ / › para avançar passo a passo. Funcionam no celular e também aceitam as setas do teclado.'),
        ],
      },

      {
        id: 'arvore-binaria',
        titulo: 'Árvores binárias — conceitos',
        resumo: 'Estrutura hierárquica de nós; cada nó tem no máximo dois filhos.',
        tags: ['Árvores', 'Raiz', 'Altura'],
        blocos: [
          def('<strong>Árvore</strong> é uma estrutura hierárquica formada por <strong>nós</strong>. Pode ser <strong>vazia</strong> (sem nenhum nó) ou <strong>não vazia</strong> (com uma raiz e subárvores). É <strong>binária</strong> porque cada nó tem, no máximo, <strong>dois filhos</strong>: esquerdo e direito.'),
          diag(`                 A          ← raiz
                / \\
               B   C         ← filhos de A (irmãos)
              / \\   \\
             D   E   F        ← folhas: D, E e F`),
          h('Elementos de uma árvore'),
          tabela(
            ['Elemento', 'Definição'],
            [
              ['<strong>Raiz</strong>', 'Nó sem pai; o primeiro da árvore.'],
              ['<strong>Pai / filho</strong>', 'Nó que tem filhos / nó diretamente abaixo de outro.'],
              ['<strong>Irmãos</strong>', 'Nós que têm o mesmo pai.'],
              ['<strong>Folha</strong>', 'Nó terminal, sem filhos (D, E e F no exemplo).'],
              ['<strong>Nó interno</strong>', 'Tem pelo menos um filho.'],
              ['<strong>Subárvore</strong>', 'Um nó e todos os seus descendentes.'],
              ['<strong>Ancestral</strong>', 'Qualquer nó no caminho entre a raiz e determinado nó.'],
            ]
          ),
          h('Caminho e longitude'),
          def('<strong>Caminho</strong> é uma sequência de nós em que cada nó é pai do próximo. Se existe caminho entre dois nós, ele é <strong>único</strong>. A <strong>longitude</strong> é a quantidade de <strong>ligações</strong> entre os nós percorridos.'),
          diag(`Caminho de A até D (na árvore do exemplo):

   A
  /
 B       → 3 nós (A, B, D), 2 ligações, longitude = 2
/
D

Um caminho de um nó para ele mesmo tem longitude 0.`),
          h('Altura, nível e peso'),
          tabela(
            ['Conceito', 'Definição', 'Exemplo'],
            [
              ['<strong>Altura de um nó</strong>', 'Maior longitude entre ele e uma folha descendente (sempre o caminho <strong>mais longo</strong>).', 'Folha tem altura 0.'],
              ['<strong>Altura da árvore</strong>', 'Altura da <strong>raiz</strong>.', 'No exemplo maior: A→B→D→F, altura 3.'],
              ['<strong>Nível</strong>', 'Longitude do caminho da raiz até o nó (contado de cima para baixo).', 'Raiz = nível 0, filhos = 1, netos = 2.'],
              ['<strong>Peso</strong>', 'Quantidade total de nós da árvore.', 'Árvore vazia = 0.'],
            ]
          ),
          diag(`                  A    altura 3 · nível 0
               /       \\
              B          C    altura de B = 2 · nível 1
            /             \\
           D                E    altura de D e C = 1 · nível 2
          /
         F                       altura de F e E = 0 · nível 3`),
          erro('<strong>Convenção das implementações:</strong> árvore vazia tem altura <code>-1</code> e folha tem altura <code>0</code>. Isso facilita o cálculo recursivo: <code>altura = 1 + max(altura_esq, altura_dir)</code>.'),
          tip('Não confunda: <strong>nível</strong> cresce de cima para baixo a partir da raiz; <strong>altura</strong> olha para baixo a partir do nó até a folha mais distante. O último nível ocupado da árvore é igual à sua altura.'),
        ],
      },

      {
        id: 'tipos-arvore',
        titulo: 'Tipos de árvores binárias',
        resumo: 'Completa, cheia, quase cheia e degenerada — classificação que cai muito na prova.',
        tags: ['Árvores', 'Classificação'],
        blocos: [
          def('Existem quatro classificações importantes de árvores binárias. Elas diferem pela quantidade de filhos por nó e pelo alinhamento das folhas.'),
          h('1. Completa'),
          def('Cada nó tem <strong>exatamente dois filhos</strong> ou <strong>nenhum</strong>. Não pode existir nó com apenas um filho (definição usada na disciplina).'),
          diag(`          A
        /   \\
       B     C
      / \\   / \\
     D   E F   G
    / \\
   H   J        ← todos internos têm 2 filhos; folhas têm 0`),
          h('2. Cheia'),
          def('É <strong>completa</strong> <strong>e</strong> todas as folhas estão no <strong>mesmo nível</strong>.'),
          diag(`            A
          /   \\
         B     C
        / \\   / \\
       D   E F   G     ← todas as folhas no nível 2`),
          h('3. Quase cheia'),
          def('Está <strong>cheia até o penúltimo nível</strong> e os nós do último nível ficam o <strong>mais à esquerda possível</strong>. Essa é a forma usada em <strong>heaps</strong>.'),
          diag(`            A
          /   \\
         B     C
        / \\   /
       D   E F          ← último nível preenchido da esquerda para a direita`),
          h('4. Degenerada'),
          def('Cada nó interno tem <strong>apenas um filho</strong>: a árvore se comporta como uma <strong>lista encadeada</strong> e sua altura cresce proporcionalmente ao nº de nós.'),
          diag(`    1
      \\
        2
         \\
           3
            \\
              4      ← altura = n − 1 (pior caso)`),
          tabela(
            ['Tipo', 'Regra principal'],
            [
              ['<strong>Completa</strong>', 'Nó tem 2 filhos ou 0 filhos.'],
              ['<strong>Cheia</strong>', 'Completa + todas as folhas no mesmo nível.'],
              ['<strong>Quase cheia</strong>', 'Cheia até o penúltimo nível; último nível à esquerda.'],
              ['<strong>Degenerada</strong>', 'Cada nó interno tem 1 filho → parece lista.'],
            ]
          ),
          tip('A ordem de “especialidade” é: <strong>cheia ⊂ completa</strong>. Toda cheia é completa, mas nem toda completa é cheia. A quase cheia é a base dos <strong>heaps</strong>; a degenerada é o <strong>pior caso</strong> de altura.'),
        ],
      },

      {
        id: 'formulas-arvore',
        titulo: 'Fórmulas importantes de árvores',
        resumo: 'Máximo de nós por nível, nós de árvore cheia e altura mínima/máxima.',
        tags: ['Árvores', 'Fórmulas', 'Log'],
        blocos: [
          def('Considere <code>N</code> = quantidade de nós e <code>h</code> = altura da árvore (com folha = 0).'),
          h('Máximo de nós por nível'),
          formula('Nível k → 2ᵏ nós', 'cada nível tem no máximo o dobro do anterior'),
          tabela(
            ['Nível', '0', '1', '2', '3', '4'],
            [['Máx. nós', '2⁰ = 1', '2¹ = 2', '2² = 4', '2³ = 8', '2⁴ = 16']]
          ),
          h('Nós de uma árvore cheia'),
          formula('N = 2^(h+1) − 1', 'exemplo: altura 3 → 2⁴ − 1 = 15 nós'),
          h('Altura de uma árvore cheia'),
          formula('h = log₂(N + 1) − 1', 'use quando souber N de uma árvore cheia'),
          h('Altura de uma árvore degenerada'),
          formula('h = N − 1', 'exemplo: 5 nós → altura máxima 4'),
          h('Altura mínima e máxima (qualquer árvore binária)'),
          tabela(
            ['Caso', 'Quando', 'Fórmula'],
            [
              ['<strong>Altura máxima</strong>', 'Árvore degenerada', '<code>h = N − 1</code>'],
              ['<strong>Altura mínima</strong>', 'Nós distribuídos no menor nº de níveis', '<code>h = ⌈log₂(N + 1)⌉ − 1</code>'],
            ]
          ),
          tip('Decore os dois extremos: <strong>altura máxima = N−1</strong> (degenerada, <code>O(n)</code>) e <strong>altura mínima ≈ log₂N</strong> (balanceada, <code>O(log n)</code>). Toda a complexidade de ABB e AVL depende disso.'),
          visual('medidas', 'Nível × altura na prática', 'Toque em “Próximo” para contar as ligações nó a nó.'),
        ],
      },

      {
        id: 'caminhamento',
        titulo: 'Caminhamento em árvores',
        resumo: 'DFS (pré, em e pós-ordem) e BFS (por níveis, usando fila).',
        tags: ['Árvores', 'DFS', 'BFS'],
        blocos: [
          def('<strong>Caminhamento</strong> é visitar todos os nós em uma determinada ordem. As duas formas principais são <strong>profundidade (DFS)</strong> — percorre um ramo inteiro antes de outro — e <strong>largura (BFS)</strong> — nível por nível.'),
          h('Árvore usada nos exemplos'),
          diag(`             A
           /   \\
          B     C
         / \\     \\
        D   E     F
           / \\
          G   H`),
          h('Caminhamento em profundidade (DFS)'),
          tabela(
            ['Tipo', 'Ordem de visita', 'Sequência resultante'],
            [
              ['<strong>Pré-ordem</strong>', 'Raiz → Esquerda → Direita', 'A → B → D → E → G → H → C → F'],
              ['<strong>Em ordem</strong>', 'Esquerda → Raiz → Direita', 'D → B → G → E → H → A → C → F'],
              ['<strong>Pós-ordem</strong>', 'Esquerda → Direita → Raiz', 'D → G → H → E → B → F → C → A'],
            ]
          ),
          ana('Dica para decorar: olhe a <strong>posição da raiz</strong>. Pré-ordem = raiz <strong>primeiro</strong>; em ordem = raiz <strong>no meio</strong>; pós-ordem = raiz <strong>por último</strong>.'),
          code('C', `void preOrdem(No *r) {
    if (r == NULL) return;
    printf("%c ", r->valor);   // raiz primeiro
    preOrdem(r->esquerda);
    preOrdem(r->direita);
}

void emOrdem(No *r) {
    if (r == NULL) return;
    emOrdem(r->esquerda);
    printf("%c ", r->valor);   // raiz no meio
    emOrdem(r->direita);
}

void posOrdem(No *r) {
    if (r == NULL) return;
    posOrdem(r->esquerda);
    posOrdem(r->direita);
    printf("%c ", r->valor);   // raiz por último
}`),
          h('Caminhamento em largura (BFS / por níveis)'),
          def('Percorre <strong>de cima para baixo e da esquerda para a direita</strong>, visitando todos os nós de um nível antes de avançar. Usa uma <strong>fila (FIFO)</strong> para processar os nós na ordem em que foram encontrados.'),
          p('Sequência: <strong>A → B → C → D → E → F → G → H</strong>.'),
          passos([
            'Insere a raiz na fila.',
            'Retira o primeiro nó da fila e o visita.',
            'Insere o filho esquerdo, se existir.',
            'Insere o filho direito, se existir.',
            'Repete até a fila ficar vazia.',
          ]),
          code('C', `void caminharPorNiveis(No *raiz) {
    if (raiz == NULL) return;

    Fila fila;
    inicializarFila(&fila);
    enfileirar(&fila, raiz);

    while (!filaVazia(&fila)) {
        No *atual = desenfileirar(&fila);
        printf("%d ", atual->valor);

        if (atual->esquerda != NULL)
            enfileirar(&fila, atual->esquerda);
        if (atual->direita != NULL)
            enfileirar(&fila, atual->direita);
    }
}`),
          tip('DFS usa <strong>pilha/recursão</strong>; BFS usa <strong>fila</strong>. E uma relação que sempre cai: o <strong>em ordem de uma ABB</strong> sempre produz os valores em <strong>ordem crescente</strong>.'),
          visual('caminhamento', 'Caminhamento passo a passo', 'Escolha o tipo de visita e acompanhe a sequência sendo construída.'),
        ],
      },

      {
        id: 'abb',
        titulo: 'Árvore Binária de Busca (ABB)',
        resumo: 'Esquerda menor, direita maior; busca, inserção e remoção em O(log n) se balanceada.',
        tags: ['ABB', 'Busca', 'Remoção'],
        blocos: [
          def('<strong>ABB</strong> é uma árvore binária organizada para permitir buscas rápidas. Propriedade fundamental: para todo nó, <strong>todos os valores da subárvore esquerda são menores</strong> e <strong>todos os da direita são maiores</strong> que o valor do nó.'),
          diag(`                   10
                /      \\
               5        15
              / \\      /  \\
             3   7    12   20

  em ordem → 3 → 5 → 7 → 10 → 12 → 15 → 20  (crescente!)`),
          h('Busca'),
          passos([
            'Se a árvore estiver vazia → elemento não existe.',
            'Se o valor for <strong>igual</strong> à raiz → encontrado.',
            'Se for <strong>menor</strong> → continue pela subárvore <strong>esquerda</strong>.',
            'Se for <strong>maior</strong> → continue pela subárvore <strong>direita</strong>.',
          ]),
          p('Exemplo: procurar <strong>12</strong> percorre <code>10 → 15 → 12</code>. Os outros nós nem são visitados.'),
          h('Inserção'),
          p('Segue a mesma lógica da busca: compara com a raiz, vai para esquerda se menor ou direita se maior, e insere quando encontra uma posição <strong>vazia</strong>. A inserção sempre acontece numa <strong>folha</strong>.'),
          p('Exemplo: inserir <strong>8</strong> na árvore acima → <code>10 → 5 → 7</code>, e 8 vira filho direito de 7.'),
          h('Remoção — três casos'),
          tabela(
            ['Caso', 'O que fazer'],
            [
              ['<strong>1. Nó é folha</strong>', 'Libera o nó e coloca <code>NULL</code> no ponteiro do pai.'],
              ['<strong>2. Tem 1 filho</strong>', 'O filho <strong>ocupa o lugar</strong> do nó removido.'],
              ['<strong>3. Tem 2 filhos</strong>', 'Substitui pelo <strong>maior valor da subárvore esquerda</strong> (antecessor) ou pelo <strong>menor da direita</strong> (sucessor) e remove esse nó substituto.'],
            ]
          ),
          diag(`Remover 20 (2 filhos), usando o antecessor (15):

      Antes                    Depois
        20                       15
       /  \\                     /   \\
     10    30                 10     30
    / \\   / \\                /      / \\
   5  15 25 35               5      25  35`),
          h('Complexidade'),
          tabela(
            ['Operação', 'Árvore balanceada', 'Árvore degenerada'],
            [
              ['Busca', '<code>O(log n)</code>', '<code>O(n)</code>'],
              ['Inserção', '<code>O(log n)</code>', '<code>O(n)</code>'],
              ['Remoção', '<code>O(log n)</code>', '<code>O(n)</code>'],
            ]
          ),
          erro('Uma ABB comum <strong>não garante</strong> balanceamento. Inserindo valores já ordenados (1, 2, 3, 4...), a árvore vira degenerada e as operações caem para <code>O(n)</code>.'),
          tip('A remoção com 2 filhos é o ponto mais cobrado: <strong>antecessor</strong> = maior da esquerda; <strong>sucessor</strong> = menor da direita. Depois de substituir, remova o nó usado na substituição (ele terá no máximo 1 filho).'),
          visual('abb', 'ABB em ação', 'Veja o caminho da busca e onde uma nova folha é inserida.'),
        ],
      },

      {
        id: 'avl',
        titulo: 'Árvore AVL',
        resumo: 'ABB balanceada: o fator de balanceamento de todo nó é -1, 0 ou +1.',
        tags: ['AVL', 'Balanceamento', 'FB'],
        blocos: [
          def('<strong>Árvore AVL</strong> é uma ABB com uma regra extra: para <strong>todo nó</strong>, a diferença entre as alturas das subárvores esquerda e direita é, no máximo, <strong>1</strong>. Assim ela garante altura <code>O(log n)</code> e operações eficientes.'),
          warn('A AVL <strong>não garante a menor altura possível</strong> — ela garante que a árvore fique <strong>suficientemente balanceada</strong> para manter busca, inserção e remoção em <code>O(log n)</code>.'),
          h('Fator de balanceamento (FB)'),
          formula('FB = h_esquerda − h_direita', 'h_E = altura da subárvore esquerda · h_D = altura da direita'),
          tabela(
            ['FB', 'Significado'],
            [
              ['<code>+1</code>', 'Subárvore <strong>esquerda</strong> é 1 nível maior'],
              ['<code>0</code>', 'Subárvores com a mesma altura'],
              ['<code>−1</code>', 'Subárvore <strong>direita</strong> é 1 nível maior'],
            ]
          ),
          p('Se o FB sair dessa faixa (−1, 0, +1), o nó está <strong>desregulado</strong> e precisa de rotação.'),
          h('Inserção em AVL'),
          passos([
            'Insere normalmente, seguindo as regras de <strong>ABB</strong>.',
            'Volta pelo caminho percorrido em direção à raiz.',
            'Verifica o fator de balanceamento de cada <strong>ancestral</strong>.',
            'Se algum nó estiver desregulado, aplica a <strong>rotação</strong> necessária.',
          ]),
          p('O <strong>primeiro ancestral desregulado</strong> mais próximo do nó inserido é o ponto de correção.'),
          h('Complexidade'),
          tabela(
            ['Operação', 'Complexidade'],
            [
              ['Busca', '<code>O(log n)</code>'],
              ['Inserção', '<code>O(log n)</code>'],
              ['Remoção', '<code>O(log n)</code>'],
              ['Rotação simples ou dupla', '<code>O(1)</code> — só reorganiza ponteiros'],
            ]
          ),
          tip('Decore a regra AVL: <strong>|FB| ≤ 1 em todo nó</strong>. Se você calcular <code>h_E − h_D</code> e der 2 ou −2, é sinal de que precisa rotacionar.'),
        ],
      },

      {
        id: 'rotacoes-avl',
        titulo: 'Rotações AVL (LL, LR, RR, RL)',
        resumo: 'Quatro casos de desbalanceamento e a rotação que corrige cada um.',
        tags: ['AVL', 'Rotações', 'Prova'],
        blocos: [
          def('As <strong>rotações</strong> reorganizam os ponteiros para recuperar o balanceamento <strong>sem perder a propriedade de ABB</strong>. Existem quatro situações, nomeadas pela direção do crescimento.'),
          h('1. Caso LL — rotação simples à direita'),
          p('Cresceu à <strong>esquerda do nó</strong> e à <strong>esquerda do filho esquerdo</strong>. O filho esquerdo sobe.'),
          diag(`   Antes              Depois
     30                 20
     /                  /  \\
    20                10    30
   /
  10`),
          h('2. Caso LR — rotação dupla à direita'),
          p('Cresceu à <strong>esquerda do nó</strong>, mas à <strong>direita do filho esquerdo</strong>. Duas etapas: rotação à esquerda no filho esquerdo, depois à direita no nó.'),
          diag(`   Antes              Depois
     30                 20
     /                  /  \\
    10                10    30
      \\
       20`),
          h('3. Caso RR — rotação simples à esquerda'),
          p('Cresceu à <strong>direita do nó</strong> e à <strong>direita do filho direito</strong>. O filho direito sobe.'),
          diag(`   Antes              Depois
    10                   20
      \\                  /  \\
       20               10    30
         \\
          30`),
          h('4. Caso RL — rotação dupla à esquerda'),
          p('Cresceu à <strong>direita do nó</strong>, mas à <strong>esquerda do filho direito</strong>. Duas etapas: rotação à direita no filho direito, depois à esquerda no nó.'),
          diag(`   Antes              Depois
    10                   20
      \\                  /  \\
       30               10    30
      /
     20`),
          h('Tabela definitiva (decore!)'),
          tabela(
            ['Caso', 'Situação', 'Rotação'],
            [
              ['<strong>LL</strong>', 'Esquerda da esquerda', 'Simples à <strong>direita</strong>'],
              ['<strong>LR</strong>', 'Direita da esquerda', 'Dupla à <strong>direita</strong>'],
              ['<strong>RR</strong>', 'Direita da direita', 'Simples à <strong>esquerda</strong>'],
              ['<strong>RL</strong>', 'Esquerda da direita', 'Dupla à <strong>esquerda</strong>'],
            ]
          ),
          ana('Memorização: <strong>simples</strong> quando o caminho de crescimento vai na <strong>mesma direção</strong> (LL, RR). <strong>Dupla</strong> quando ele <strong>muda de direção</strong> (LR, RL). A palavra “dupla” indica que são duas rotações.'),
          erro('Atenção à direção da rotação: ela é <strong>oposta ao lado do excesso</strong> no caso simples. Excesso à esquerda (LL) → rotação à direita; excesso à direita (RR) → rotação à esquerda.'),
          tip('Esta é uma das partes mais importantes para a prova. Treine desenhar o “antes” e o “depois” dos quatro casos e sempre confira se a propriedade da ABB (esquerda menor, direita maior) foi mantida.'),
          visual('avl', 'Laboratório de balanceamento AVL', 'Alterne entre LL, LR, RR e RL: os selos mostram o fator de balanceamento de cada nó.'),
        ],
      },

      {
        id: 'ordenacao-overview',
        titulo: 'Ordenação — conceitos e comparação',
        resumo: 'Visão geral dos 5 algoritmos de ordenação vista em aula.',
        tags: ['Ordenação', 'Tabela', 'Revisão'],
        blocos: [
          def('<strong>Ordenação</strong> organiza os elementos de uma coleção em ordem <strong>crescente</strong> (menor → maior) ou <strong>decrescente</strong> (maior → menor). Exemplo: <code>[5, 3, 8, 1, 2]</code> → <code>[1, 2, 3, 5, 8]</code>.'),
          h('Conceitos que aparecem na prova'),
          lista([
            '<strong>Comparação:</strong> verifica qual de dois elementos é maior/menor.',
            '<strong>Troca (swap):</strong> inverte a posição de dois elementos.',
            '<strong>In-place:</strong> ordena na própria estrutura, com pouca memória extra.',
            '<strong>Estável:</strong> mantém a ordem relativa de elementos com valores iguais.',
          ]),
          h('Comparação entre algoritmos'),
          tabela(
            ['Algoritmo', 'Melhor caso', 'Caso médio', 'Pior caso'],
            [
              ['Bubble Sort', '<code>O(n)</code>', '<code>O(n²)</code>', '<code>O(n²)</code>'],
              ['Insertion Sort', '<code>O(n)</code>', '<code>O(n²)</code>', '<code>O(n²)</code>'],
              ['Selection Sort', '<code>O(n²)</code>', '<code>O(n²)</code>', '<code>O(n²)</code>'],
              ['Quick Sort', '<code>O(n log n)</code>', '<code>O(n log n)</code>', '<code>O(n²)</code>'],
              ['Merge Sort', '<code>O(n log n)</code>', '<code>O(n log n)</code>', '<code>O(n log n)</code>'],
            ]
          ),
          h('Estratégia, memória e estabilidade'),
          tabela(
            ['Característica', 'Bubble', 'Insertion', 'Selection', 'Quick', 'Merge'],
            [
              ['Estratégia', 'Trocas adjacentes', 'Inserção', 'Seleção', 'Divisão e conquista', 'Divisão e conquista'],
              ['In-place', 'Sim', 'Sim', 'Sim', 'Sim*', 'Não'],
              ['Estável', 'Sim', 'Sim', 'Não', 'Não', 'Sim'],
              ['Memória extra', '<code>O(1)</code>', '<code>O(1)</code>', '<code>O(1)</code>', '<code>O(log n)</code> médio', '<code>O(n)</code>'],
            ],
            '*Quick Sort usa memória extra para a recursão, mas a partição é feita diretamente no vetor.'
          ),
          h('Quando usar cada um?'),
          check([
            '<strong>Bubble Sort:</strong> aprendizado dos conceitos básicos.',
            '<strong>Insertion Sort:</strong> vetores pequenos ou quase ordenados.',
            '<strong>Selection Sort:</strong> quando se quer reduzir o número de trocas.',
            '<strong>Quick Sort:</strong> grandes conjuntos, bom desempenho médio.',
            '<strong>Merge Sort:</strong> grandes conjuntos com desempenho <strong>garantido</strong> e estabilidade.',
          ]),
          tip('Decore o par <strong>Quick vs Merge</strong>: os dois são <code>O(n log n)</code> em média, mas só o <strong>Merge</strong> mantém <code>O(n log n)</code> no pior caso e é <strong>estável</strong> — porém gasta <code>O(n)</code> de memória. O <strong>Quick</strong> é in-place, mas pode cair para <code>O(n²)</code> com pivô ruim.'),
          visual('ordenacao', 'Laboratório dos 5 algoritmos', 'Mesmo vetor para todos os algoritmos: troque a aba e compare comparações, movimentos e o resultado.'),
        ],
      },

      {
        id: 'bubble-sort',
        titulo: 'Bubble Sort',
        resumo: 'Compara e troca adjacentes; o maior “sobe” para o fim a cada passagem.',
        tags: ['Ordenação', 'Trocas', 'Estável'],
        blocos: [
          def('<strong>Bubble Sort</strong> percorre o vetor várias vezes, comparando elementos <strong>vizinhos</strong> e trocando-os quando estão fora de ordem. A cada passagem, o maior elemento ainda não ordenado “sobe” até o final, como uma bolha.'),
          passos([
            'Compara dois elementos adjacentes.',
            'Se o atual for maior que o próximo, <strong>troca</strong>.',
            'Continua até o fim do vetor.',
            'Repete até ordenar — ou até uma passagem sem nenhuma troca (otimização).',
          ]),
          code('C', `[5, 3, 8, 1, 2]  → troca 5 e 3 → [3, 5, 8, 1, 2]
                  → sem troca   → [3, 5, 8, 1, 2]
                  → troca 8 e 1 → [3, 5, 1, 8, 2]
                  → troca 8 e 2 → [3, 5, 1, 2, 8]   (8 no lugar certo)

próxima passagem: [3, 1, 2, 5, 8]  (5 no lugar certo)
resultado final:  [1, 2, 3, 5, 8]`),
          code('C', `void bubble_sort(int vetor[], int tamanho) {
    for (int i = 0; i < tamanho - 1; i++) {
        int trocou = 0;
        for (int j = 0; j < tamanho - 1 - i; j++) {
            if (vetor[j] > vetor[j + 1]) {
                int temp = vetor[j];
                vetor[j] = vetor[j + 1];
                vetor[j + 1] = temp;
                trocou = 1;
            }
        }
        if (!trocou) break;   // vetor já ordenado
    }
}`),
          tabela(
            ['Caso', 'Complexidade'],
            [
              ['Melhor (já ordenado, com otimização)', '<code>O(n)</code>'],
              ['Médio', '<code>O(n²)</code>'],
              ['Pior (ordem inversa)', '<code>O(n²)</code>'],
            ]
          ),
          check(['In-place: sim', 'Estável: sim', 'Memória auxiliar: <code>O(1)</code>']),
          tip('O truque do <code>trocou</code> transforma o melhor caso em <code>O(n)</code>: se uma passagem inteira não trocou nada, o vetor já está ordenado e o algoritmo encerra.'),
          visual('ordenacao', 'Bubble Sort em movimento', 'Observe a maior barra “subindo” até o fim a cada passagem.', { variante: 'bubble' }),
        ],
      },

      {
        id: 'insertion-sort',
        titulo: 'Insertion Sort',
        resumo: 'Constrói uma parte ordenada e insere cada novo elemento na posição correta.',
        tags: ['Ordenação', 'Inserção', 'Estável'],
        blocos: [
          def('<strong>Insertion Sort</strong> funciona como organizar <strong>cartas na mão</strong>: mantém uma parte já ordenada e vai inserindo cada novo elemento (<em>key</em>) na posição correta, deslocando os maiores para a direita.'),
          passos([
            'Considere o primeiro elemento como parte ordenada.',
            'Pegue o próximo elemento (<code>key</code>).',
            'Compare com os anteriores.',
            'Desloque para a direita os elementos <strong>maiores</strong> que a chave.',
            'Insira a chave na posição correta e repita.',
          ]),
          code('C', `[5, 3, 8, 1, 2]   key = 3 → desloca 5  → [3, 5, 8, 1, 2]
                   key = 8 → permanece   → [3, 5, 8, 1, 2]
                   key = 1 → desloca todos → [1, 3, 5, 8, 2]
                   key = 2 → desloca 3,5,8 → [1, 2, 3, 5, 8]`),
          code('C', `void insertion_sort(int vetor[], int tamanho) {
    for (int i = 1; i < tamanho; i++) {
        int key = vetor[i];       // elemento a inserir
        int j = i - 1;

        while (j >= 0 && vetor[j] > key) {
            vetor[j + 1] = vetor[j];  // desloca para a direita
            j--;
        }
        vetor[j + 1] = key;           // posição correta
    }
}`),
          tabela(
            ['Caso', 'Complexidade'],
            [
              ['Melhor (já ordenado)', '<code>O(n)</code>'],
              ['Médio', '<code>O(n²)</code>'],
              ['Pior (ordem inversa)', '<code>O(n²)</code>'],
            ]
          ),
          check(['In-place: sim', 'Estável: sim', 'Ideal para vetores pequenos ou quase ordenados']),
          tip('O <code>while</code> para quando encontra um elemento <strong>menor ou igual</strong> à chave — por isso o algoritmo é <strong>estável</strong> (não desloca elementos iguais).'),
          visual('ordenacao', 'Insertion Sort em movimento', 'A parte verde já está ordenada; a barra azul é a chave sendo inserida.', { variante: 'insertion' }),
        ],
      },

      {
        id: 'selection-sort',
        titulo: 'Selection Sort',
        resumo: 'A cada passagem, escolhe o menor da parte não ordenada e troca com a posição atual.',
        tags: ['Ordenação', 'Seleção', 'Não estável'],
        blocos: [
          def('<strong>Selection Sort</strong> seleciona repetidamente o <strong>menor valor</strong> da parte ainda não ordenada e o coloca na posição correta. Diferente do Bubble, faz <strong>no máximo uma troca por passagem</strong>.'),
          passos([
            'Considere a primeira posição como a que receberá o menor.',
            'Percorre o restante procurando o menor valor.',
            'Guarda a posição desse menor.',
            'Troca o menor com o elemento da posição atual.',
            'Avança para a próxima posição e repete.',
          ]),
          code('C', `[5, 3, 8, 1, 2]  menor = 1 → troca com o 1º → [1, 3, 8, 5, 2]
                  menor = 2 → troca com o 2º → [1, 2, 8, 5, 3]
                  menor = 3 → troca com o 3º → [1, 2, 3, 5, 8]`),
          code('C', `void selection_sort(int vetor[], int tamanho) {
    for (int i = 0; i < tamanho - 1; i++) {
        int menor = i;                 // índice do menor
        for (int j = i + 1; j < tamanho; j++)
            if (vetor[j] < vetor[menor])
                menor = j;

        if (menor != i) {              // troca só se mudou
            int temp = vetor[i];
            vetor[i] = vetor[menor];
            vetor[menor] = temp;
        }
    }
}`),
          tabela(
            ['Caso', 'Complexidade'],
            [
              ['Melhor', '<code>O(n²)</code>'],
              ['Médio', '<code>O(n²)</code>'],
              ['Pior', '<code>O(n²)</code>'],
            ]
          ),
          check(['In-place: sim', 'Estável: <strong>não</strong> (implementação tradicional)', 'No máximo <code>n − 1</code> trocas']),
          tip('É o único dos cinco que é <strong>sempre O(n²)</strong>, mesmo com o vetor já ordenado. Sua vantagem é justamente fazer <strong>pouquíssimas trocas</strong>.'),
          visual('ordenacao', 'Selection Sort em movimento', 'A cada passagem, o menor valor da parte não ordenada é levado à posição atual.', { variante: 'selection' }),
        ],
      },

      {
        id: 'quick-sort',
        titulo: 'Quick Sort',
        resumo: 'Divisão e conquista com pivô: menores à esquerda, maiores à direita.',
        tags: ['Ordenação', 'Pivô', 'Recursão'],
        blocos: [
          def('<strong>Quick Sort</strong> usa <strong>divisão e conquista</strong>: escolhe um elemento chamado <strong>pivô</strong>, rearranja o vetor colocando os menores à esquerda e os maiores à direita. O pivô fica em sua posição definitiva e o processo se repete recursivamente nas duas partes.'),
          passos([
            'Escolhe um pivô (na implementação vista, o <strong>último</strong> elemento).',
            'Separa os menores (ou iguais) à esquerda e os maiores à direita.',
            'Coloca o pivô entre as duas partes.',
            'Chama o Quick Sort recursivamente na esquerda e na direita.',
            'Para quando a parte tiver tamanho 0 ou 1.',
          ]),
          code('C', `[5, 3, 8, 1, 2]   pivô = 2
após partição:   [1, 2, 8, 5, 3]   ↑ pivô na posição definitiva

esquerda: [1]     direita: [8, 5, 3]
recursivamente... resultado: [1, 2, 3, 5, 8]`),
          code('C', `int partition(int vetor[], int inicio, int fim) {
    int pivo = vetor[fim];
    int i = inicio - 1;              // posição dos menores

    for (int j = inicio; j < fim; j++) {
        if (vetor[j] <= pivo) {
            i++;
            int temp = vetor[i];
            vetor[i] = vetor[j];
            vetor[j] = temp;
        }
    }
    int temp = vetor[i + 1];         // coloca pivô no lugar certo
    vetor[i + 1] = vetor[fim];
    vetor[fim] = temp;
    return i + 1;
}

void quick_sort(int vetor[], int inicio, int fim) {
    if (inicio < fim) {
        int pivo = partition(vetor, inicio, fim);
        quick_sort(vetor, inicio, pivo - 1);
        quick_sort(vetor, pivo + 1, fim);
    }
}
// chamada: quick_sort(vetor, 0, tamanho - 1);`),
          tabela(
            ['Caso', 'Complexidade', 'Quando'],
            [
              ['Melhor', '<code>O(n log n)</code>', 'Pivô divide em partes quase iguais.'],
              ['Médio', '<code>O(n log n)</code>', 'Pivô razoável.'],
              ['Pior', '<code>O(n²)</code>', 'Pivô isola só 1 elemento por passagem.'],
            ]
          ),
          check(['In-place na partição', 'Estável: <strong>não</strong>', 'Memória: <code>O(log n)</code> médio / <code>O(n)</code> pior (recursão)']),
          erro('A escolha inadequada do pivô (ex.: sempre o maior ou o menor em vetor já ordenado) degrada o desempenho para <code>O(n²)</code>.'),
          tip('A ideia-chave: o pivô escolhido na implementação da aula é <code>vetor[fim]</code>. A partição usa <code>i</code> como “fronteira dos menores” e troca <code>vetor[i+1]</code> com <code>vetor[fim]</code> no final.'),
          visual('ordenacao', 'Quick Sort em movimento', 'O pivô fica marcado; acompanhe a fronteira dos menores e as recursões nas duas metades.', { variante: 'quick' }),
        ],
      },

      {
        id: 'merge-sort',
        titulo: 'Merge Sort',
        resumo: 'Divide até partes unitárias e depois intercala (merge) em ordem crescente.',
        tags: ['Ordenação', 'Intercalação', 'Estável'],
        blocos: [
          def('<strong>Merge Sort</strong> também usa <strong>divisão e conquista</strong>, mas divide o vetor ao meio recursivamente até cada parte ter <strong>um elemento</strong>. Depois <strong>intercala</strong> (merge) as partes, sempre inserindo o menor elemento primeiro.'),
          passos([
            'Divide o vetor em duas metades.',
            'Divide cada metade recursivamente até partes unitárias.',
            'Compara os elementos das duas partes.',
            'Insere o menor primeiro em um vetor auxiliar.',
            'Combina tudo até obter o vetor ordenado.',
          ]),
          code('C', `[5, 3, 8, 1]
        /        \\
    [5, 3]      [8, 1]
    /   \\       /   \\
   [5]  [3]    [8]  [1]

intercalação:
  [5] + [3] → [3, 5]
  [8] + [1] → [1, 8]
  [3, 5] + [1, 8] → [1, 3, 5, 8]`),
          code('C', `void merge(int vetor[], int inicio, int meio, int fim) {
    int n1 = meio - inicio + 1;
    int n2 = fim - meio;
    int esquerda[n1], direita[n2];    // VLA (C99)

    for (int i = 0; i < n1; i++) esquerda[i] = vetor[inicio + i];
    for (int j = 0; j < n2; j++) direita[j] = vetor[meio + 1 + j];

    int i = 0, j = 0, k = inicio;
    while (i < n1 && j < n2) {
        if (esquerda[i] <= direita[j])
            vetor[k++] = esquerda[i++];
        else
            vetor[k++] = direita[j++];
    }
    while (i < n1) vetor[k++] = esquerda[i++];
    while (j < n2) vetor[k++] = direita[j++];
}

void merge_sort(int vetor[], int inicio, int fim) {
    if (inicio < fim) {
        int meio = inicio + (fim - inicio) / 2;
        merge_sort(vetor, inicio, meio);
        merge_sort(vetor, meio + 1, fim);
        merge(vetor, inicio, meio, fim);
    }
}
// chamada: merge_sort(vetor, 0, tamanho - 1);`),
          tabela(
            ['Caso', 'Complexidade'],
            [
              ['Melhor', '<code>O(n log n)</code>'],
              ['Médio', '<code>O(n log n)</code>'],
              ['Pior', '<code>O(n log n)</code>'],
            ]
          ),
          check([' Estável: sim', 'Não in-place: usa <code>O(n)</code> de memória', 'Desempenho previsível']),
          warn('A implementação da aula usa <strong>VLA</strong> (vetores de tamanho variável, suportados no C99). Para vetores muito grandes, prefira alocação dinâmica com <code>malloc</code>.'),
          tip('O <code>&lt;=</code> na comparação <code>esquerda[i] &lt;= direita[j]</code> garante a <strong>estabilidade</strong>: em caso de empate, o elemento da esquerda (que vinha antes) é colocado primeiro.'),
          visual('ordenacao', 'Merge Sort em movimento', 'Veja a divisão em metades e a intercalação: sempre entra primeiro o menor valor.', { variante: 'merge' }),
        ],
      },

      {
        id: 'busca',
        titulo: 'Busca sequencial e binária',
        resumo: 'Sequencial funciona em qualquer lista (O(n)); binária exige ordenação (O(log n)).',
        tags: ['Busca', 'O(log n)', 'Final'],
        blocos: [
          def('<strong>Busca</strong> é a operação que encontra um elemento em um conjunto de dados (ou conclui que ele não existe). A escolha do algoritmo depende principalmente de os dados estarem <strong>ordenados</strong> ou não.'),
          h('Busca sequencial (exaustiva)'),
          def('Percorre os elementos <strong>um por um</strong>, do primeiro ao último, comparando cada um com o valor procurado. Funciona com dados <strong>ordenados ou não</strong>.'),
          tabela(
            ['Caso', 'Complexidade'],
            [
              ['Melhor (está na 1ª posição)', '<code>O(1)</code>'],
              ['Médio', '<code>O(n)</code>'],
              ['Pior (último ou ausente)', '<code>O(n)</code>'],
            ]
          ),
          diag(`valores = [10, 20, 30, 40, 50]   procurando 40

comparação 1: 10 ≠ 40
comparação 2: 20 ≠ 40
comparação 3: 30 ≠ 40
comparação 4: 40 = 40  → encontrado no índice 3`),
          p('Otimização: se os dados estiverem ordenados, a busca pode <strong>parar</strong> quando encontrar um elemento maior que o procurado.'),
          h('Busca binária'),
          def('<strong>Busca binária</strong> divide repetidamente o intervalo de busca <strong>pela metade</strong>. <strong>Pré-requisito obrigatório: os dados precisam estar ordenados.</strong>'),
          passos([
            'Define início e fim do intervalo.',
            'Calcula a posição do meio: <code>meio = inicio + (fim - inicio) / 2</code>.',
            'Compara o valor com o elemento do meio:',
            '<strong>Igual</strong> → encontrado; <strong>Menor</strong> → busca na metade esquerda; <strong>Maior</strong> → metade direita.',
            'Repete até encontrar ou o intervalo esvaziar.',
          ]),
          code('C', `int PesquisaBinaria(int Elem, int V[], int tam) {
    int inicio = 0;
    int fim = tam - 1;

    while (inicio <= fim) {
        int meio = inicio + (fim - inicio) / 2;

        if (Elem == V[meio]) return meio;      // encontrado
        if (Elem < V[meio])  fim = meio - 1;   // metade esquerda
        else                 inicio = meio + 1;// metade direita
    }
    return -1;   // não encontrado
}`),
          h('Versão recursiva'),
          code('C', `int PesquisaBinaria(int Elem, int V[], int inicio, int fim) {
    if (inicio > fim) return -1;              // intervalo vazio

    int meio = inicio + (fim - inicio) / 2;
    if (Elem == V[meio]) return meio;
    if (Elem < V[meio])
        return PesquisaBinaria(Elem, V, inicio, meio - 1);
    return PesquisaBinaria(Elem, V, meio + 1, fim);
}`),
          visual('busca', 'Busca em movimento', 'Compare o caminho sequencial com o salto pela metade da busca binária — inclusive quando o valor não existe.'),
          h('Comparação direta'),
          tabela(
            ['Característica', 'Sequencial', 'Binária'],
            [
              ['Dados ordenados', 'Não obrigatório', '<strong>Obrigatório</strong>'],
              ['Estratégia', 'Um por um', 'Divide pela metade'],
              ['Melhor caso', '<code>O(1)</code>', '<code>O(1)</code>'],
              ['Pior caso', '<code>O(n)</code>', '<code>O(log n)</code>'],
              ['Eficiência em grandes conjuntos', 'Menor', 'Maior'],
            ]
          ),
          erro('Se os dados <strong>não estiverem ordenados</strong>, a busca binária pode retornar um resultado errado. Nesse caso, use a busca sequencial — ou ordene primeiro com Merge/Quick Sort.'),
          tip('Decore o par final: <strong>sequencial = qualquer dados, O(n)</strong>; <strong>binária = ordenados, O(log n)</strong>. As duas versões da binária (iterativa e recursiva) têm a mesma complexidade; a recursiva usa <code>O(log n)</code> de pilha.'),
        ],
      },
    ],
  },
];

/* ============================================================
   Renderização
   ============================================================ */

function escapar(valor) {
  return String(valor).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

/* O conteúdo é todo autorado aqui (confiável), então as tags <strong>, <code>
   e <em> são mantidas. Blocos de código e diagramas usam escapar() separadamente. */
function inline(texto) {
  return String(texto)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
}

function blocoHTML(b) {
  const leitura = ['p', 'ana', 'code', 'diag', 'visual'].includes(b.t) ? ' bloco--leitura' : '';
  switch (b.t) {
    case 'p':
      return `<div class="bloco${leitura}"><p>${inline(b.x)}</p></div>`;
    case 'h':
      return `<div class="bloco"><h4>${inline(b.x)}</h4></div>`;
    case 'def':
      return `<div class="bloco"><div class="caixa caixa--def">${inline(b.x)}</div></div>`;
    case 'ana':
      return `<div class="bloco${leitura}"><div class="caixa caixa--analogia"><strong>Analogia:</strong> ${inline(b.x)}</div></div>`;
    case 'tip':
      return `<div class="bloco"><div class="caixa caixa--dica"><strong>💡 Dica de prova:</strong> ${inline(b.x)}</div></div>`;
    case 'warn':
      return `<div class="bloco"><div class="caixa caixa--atencao"><strong>⚠️ Atenção:</strong> ${inline(b.x)}</div></div>`;
    case 'erro':
      return `<div class="bloco"><div class="caixa caixa--erro"><strong>🚨 Cuidado:</strong> ${inline(b.x)}</div></div>`;
    case 'lista':
      return `<div class="bloco"><ul class="lista">${b.x.map((i) => `<li>${inline(i)}</li>`).join('')}</ul></div>`;
    case 'passos':
      return `<div class="bloco"><ol class="passos">${b.x.map((i) => `<li>${inline(i)}</li>`).join('')}</ol></div>`;
    case 'check':
      return `<div class="bloco"><ul class="lista lista--sem-marcador">${b.x.map((i) => `<li>${inline(i)}</li>`).join('')}</ul></div>`;
    case 'formula':
      return `<div class="bloco"><div class="formula">${inline(b.x)}${b.note ? `<small>${inline(b.note)}</small>` : ''}</div></div>`;
    case 'tabela':
      return `<div class="bloco"><div class="tabela-wrap"><table class="tabela"><thead><tr>${b.head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.note ? `<p class="tabela-nota">${inline(b.note)}</p>` : ''}</div>`;
    case 'code':
      return `<div class="bloco${leitura}"><div class="code-wrap"><span class="code-rotulo">${escapar(b.ling)}</span><pre class="codigo"><code>${escapar(b.x)}</code></pre></div></div>`;
    case 'diag':
      return `<div class="bloco${leitura}"><pre class="diagrama">${escapar(b.x)}</pre>${b.note ? `<p class="legenda">${inline(b.note)}</p>` : ''}</div>`;
    case 'visual': {
      const opcoes = escapar(JSON.stringify(b.opts || {}));
      return `<div class="bloco${leitura} visual" data-visual="${escapar(b.id)}" data-opts="${opcoes}">
        <div class="visual__titulo">🎬 ${inline(b.titulo)}</div>
        ${b.legenda ? `<p class="visual__legenda">${inline(b.legenda)}</p>` : ''}
        <div class="visual__variantes" aria-label="Escolher exemplo"></div>
        <div class="visual__palco"></div>
        <div class="visual__estado" aria-live="polite"></div>
        <div class="visual__controles">
          <button class="visual__btn" type="button" data-acao="anterior" aria-label="Passo anterior" title="Passo anterior">‹</button>
          <button class="visual__btn visual__btn--play" type="button" data-acao="play" aria-label="Reproduzir passos" title="Reproduzir / pausar">▶</button>
          <button class="visual__btn" type="button" data-acao="proxima" aria-label="Próximo passo" title="Próximo passo">›</button>
          <button class="visual__btn" type="button" data-acao="reiniciar" aria-label="Reiniciar" title="Reiniciar">↺</button>
          <span class="visual__contador" aria-label="Passo atual"></span>
        </div>
        <div class="visual__legendas">
          <span><i class="ponto ponto--ativo"></i> atual</span>
          <span><i class="ponto ponto--visitado"></i> visitado / ordenado</span>
          <span><i class="ponto ponto--comp"></i> comparando</span>
          <span><i class="ponto ponto--troc"></i> movimento</span>
          <span><i class="ponto ponto--pivo"></i> pivô / chave</span>
        </div>
      </div>`;
    }
    default:
      return '';
  }
}

let bimestreAtual = 'b1';
let concluidos = new Set();

try {
  concluidos = new Set(JSON.parse(localStorage.getItem('resumo-eda-concluidos') || '[]'));
} catch (_) { /* ignora armazenamento corrompido */ }

function salvarProgresso() {
  try { localStorage.setItem('resumo-eda-concluidos', JSON.stringify([...concluidos])); } catch (_) {}
}

function textoTopico(t) {
  return [t.titulo, t.resumo, ...t.tags, ...t.blocos.map((b) => JSON.stringify(b))].join(' ').toLowerCase();
}

function renderizar() {
  const bimestre = DADOS.find((b) => b.id === bimestreAtual);
  const conteudo = document.getElementById('conteudo');

  if (typeof VISUAIS !== 'undefined') VISUAIS.pararTodos();
  conteudo.innerHTML = bimestre.topicos.map((t, i) => `
    <details class="topico${concluidos.has(t.id) ? ' topico--concluido' : ''}" id="topico-${t.id}" data-ids="${t.id}">
      <summary class="topico__cabecalho">
        <span class="topico__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="topico__titulos">
          <span class="topico__titulo">${inline(t.titulo)}</span>
          <span class="topico__resumo">${inline(t.resumo)}</span>
        </span>
        <span class="topico__direita">
          <button class="btn-check" type="button" data-check="${t.id}" aria-label="Marcar como estudado" title="Marcar como estudado">${concluidos.has(t.id) ? '✓' : '○'}</button>
          <span class="seta" aria-hidden="true">▼</span>
        </span>
      </summary>
      <div class="tags">${t.tags.map((g) => `<span class="tag">${inline(g)}</span>`).join('')}</div>
      <div class="topico__corpo">${t.blocos.map(blocoHTML).join('')}</div>
    </details>
  `).join('');

  conteudo.querySelectorAll('[data-check]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      alternarConcluido(btn.dataset.check);
    });
  });

  if (typeof VISUAIS !== 'undefined') {
    conteudo.querySelectorAll('[data-visual]').forEach((el) => {
      let opts = {};
      try { opts = JSON.parse(el.dataset.opts || '{}'); } catch (_) { /* usa padrão */ }
      VISUAIS.iniciar(el, el.dataset.visual, opts);
    });
  }

  renderizarIndice(bimestre.topicos);
  atualizarProgresso();
  aplicarBusca();
}

function renderizarIndice(topicos) {
  const indice = document.getElementById('indice');
  indice.innerHTML = topicos.map((t) => `
    <button class="chip${concluidos.has(t.id) ? ' chip--concluido' : ''}" type="button" data-ir="${t.id}">${inline(t.titulo.split(' — ')[0].split(' (')[0])}</button>
  `).join('');

  indice.querySelectorAll('[data-ir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const alvo = document.getElementById('topico-' + btn.dataset.ir);
      if (!alvo) return;
      alvo.open = true;
      alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function atualizarProgresso() {
  const todos = DADOS.flatMap((b) => b.topicos);
  const feitos = todos.filter((t) => concluidos.has(t.id)).length;
  const pct = Math.round((feitos / todos.length) * 100);
  document.getElementById('progressoTexto').textContent = `${feitos} de ${todos.length} tópicos estudados`;
  document.getElementById('progressoPct').textContent = pct + '%';
  document.getElementById('progressoPreenchimento').style.width = pct + '%';
}

function alternarConcluido(id) {
  if (concluidos.has(id)) concluidos.delete(id);
  else concluidos.add(id);
  salvarProgresso();

  const detalhes = document.getElementById('topico-' + id);
  if (detalhes) {
    detalhes.classList.toggle('topico--concluido', concluidos.has(id));
    const btn = detalhes.querySelector('[data-check]');
    if (btn) btn.textContent = concluidos.has(id) ? '✓' : '○';
  }
  const chip = document.querySelector(`[data-ir="${id}"]`);
  if (chip) chip.classList.toggle('chip--concluido', concluidos.has(id));
  atualizarProgresso();
}

function aplicarBusca() {
  const termo = document.getElementById('busca').value.trim().toLowerCase();
  const cartoes = document.querySelectorAll('.topico');
  let visiveis = 0;

  cartoes.forEach((cartao) => {
    const id = cartao.dataset.ids;
    const topico = DADOS.flatMap((b) => b.topicos).find((t) => t.id === id);
    const bate = !termo || textoTopico(topico).includes(termo);
    cartao.hidden = !bate;
    if (bate) visiveis++;
  });

  document.getElementById('contadorTopicos').textContent =
    termo ? `${visiveis} resultado${visiveis === 1 ? '' : 's'} para “${termo}”` :
    `${DADOS.find((b) => b.id === bimestreAtual).topicos.length} tópicos`;
  document.getElementById('limparBusca').hidden = !termo;

  let vazio = document.getElementById('vazio');
  if (!visiveis && !vazio) {
    vazio = document.createElement('div');
    vazio.id = 'vazio';
    vazio.className = 'vazio';
    vazio.innerHTML = '<strong>Nenhum tópico encontrado</strong>Tente outro termo ou troque de bimestre.';
    document.getElementById('conteudo').appendChild(vazio);
  } else if (visiveis && vazio) {
    vazio.remove();
  }
}

/* ---------- Eventos ---------- */
document.querySelectorAll('.aba').forEach((aba) => {
  aba.addEventListener('click', () => {
    document.querySelectorAll('.aba').forEach((a) => a.classList.remove('aba--ativa'));
    aba.classList.add('aba--ativa');
    bimestreAtual = aba.dataset.bimestre;
    document.getElementById('vazio')?.remove();
    renderizar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

document.getElementById('busca').addEventListener('input', aplicarBusca);
document.getElementById('limparBusca').addEventListener('click', () => {
  document.getElementById('busca').value = '';
  aplicarBusca();
  document.getElementById('busca').focus();
});

document.getElementById('expandirTodos').addEventListener('click', () => {
  document.querySelectorAll('.topico').forEach((d) => { d.open = true; });
});
document.getElementById('recolherTodos').addEventListener('click', () => {
  document.querySelectorAll('.topico').forEach((d) => { d.open = false; });
});

const btnTema = document.getElementById('btnTema');
try {
  if (localStorage.getItem('resumo-eda-tema') === 'escuro') {
    document.body.classList.add('tema-escuro');
    btnTema.textContent = '☀️';
  }
} catch (_) { /* ignora armazenamento indisponível */ }
btnTema.addEventListener('click', () => {
  const escuro = document.body.classList.toggle('tema-escuro');
  btnTema.textContent = escuro ? '☀️' : '🌙';
  try { localStorage.setItem('resumo-eda-tema', escuro ? 'escuro' : 'claro'); } catch (_) {}
});

const btnProva = document.getElementById('btnModoProva');
btnProva.addEventListener('click', () => {
  const ativo = document.body.classList.toggle('modo-prova');
  btnProva.classList.toggle('ativo', ativo);
  document.getElementById('modoProvaAviso').hidden = !ativo;
});

const btnTopo = document.getElementById('btnTopo');
window.addEventListener('scroll', () => {
  btnTopo.classList.toggle('btn-topo--visivel', window.scrollY > 300);
}, { passive: true });
btnTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.getElementById('linkRepo').href =
  'https://github.com/dettmann32/resumo-eda';

renderizar();
