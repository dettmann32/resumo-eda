/* ============================================================
   Resumo EDA — laboratórios visuais interativos
   Cada laboratório gera "frames" (passos) e desenha o estado
   atual em SVG (árvores) ou em barras (vetores).
   ============================================================ */

const VISUAIS = (() => {
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);

  /* ---------- Helpers para árvores ---------- */
  const no = (v, e = null, d = null) => ({ v, e, d });
  const clonar = (n) => (n ? no(n.v, clonar(n.e), clonar(n.d)) : null);
  const altura = (n) => (n ? 1 + Math.max(altura(n.e), altura(n.d)) : 0);
  const fb = (n) => altura(n.e) - altura(n.d);
  const rodarDir = (y) => { const x = y.e; y.e = x.d; x.d = y; return x; };
  const rodarEsq = (x) => { const y = x.d; x.d = y.e; y.e = x; return y; };

  /* Gira um nó específico (não sempre a raiz): essencial nos casos duplos. */
  function girar(raiz, valor, lado) {
    if (!raiz) return raiz;
    if (raiz.v === valor) return lado === 'dir' ? rodarDir(raiz) : rodarEsq(raiz);
    if (valor < raiz.v) raiz.e = girar(raiz.e, valor, lado);
    else raiz.d = girar(raiz.d, valor, lado);
    return raiz;
  }

  function encontrar(raiz, valor) {
    if (!raiz) return null;
    if (raiz.v === valor) return raiz;
    return encontrar(raiz.e, valor) || encontrar(raiz.d, valor);
  }

  /* Layout simples: posição x pela ordem "em ordem" e y pela profundidade.
     Funciona bem em tela estreita porque o SVG escala com a largura. */
  function posicoes(raiz) {
    const nos = [];
    let ordem = 0;
    let profundidade = 0;
    (function percorre(n, prof) {
      if (!n) return;
      percorre(n.e, prof + 1);
      nos.push({ n, x: 0, y: 34 + prof * 64, ordem: ordem++ });
      percorre(n.d, prof + 1);
      profundidade = Math.max(profundidade, prof);
    })(raiz, 0);
    const largura = Math.max(300, nos.length * 46);
    const passo = largura / (nos.length + 1);
    nos.forEach((p) => { p.x = (p.ordem + 1) * passo; });
    return { nos, largura, altura: 54 + profundidade * 64 };
  }

  function arvoreSVG(raiz, op = {}) {
    if (!raiz) return '';
    const { nos, largura, altura: alt } = posicoes(raiz);
    const mapa = new Map(nos.map((p) => [p.n.v, p]));
    const ativos = new Set(op.ativos || []);
    const visitados = new Set(op.visitados || []);
    const desregulados = new Set(op.desregulados || []);
    const rotulos = op.rotulos || {};

    const arestas = [];
    nos.forEach((p) => {
      [p.n.e, p.n.d].forEach((filho) => {
        if (!filho) return;
        const q = mapa.get(filho.v);
        if (q) arestas.push(`<line class="aresta" x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`);
      });
    });

    const desenhos = nos.map((p) => {
      const v = p.n.v;
      let classe = 'no';
      if (ativos.has(v)) classe += ' no--ativo';
      else if (visitados.has(v)) classe += ' no--visitado';
      if (desregulados.has(v)) classe += ' no--desregulado';
      if (op.novo === v) classe += ' no--novo';

      const f = op.fbs ? fb(p.n) : null;
      const seloFb = f === null ? '' : `<g class="fb${Math.abs(f) > 1 ? ' fb--erro' : ''}"><circle cx="${p.x + 17}" cy="${p.y - 16}" r="10"/><text x="${p.x + 17}" y="${p.y - 12}">${f > 0 ? '+' + f : f}</text></g>`;
      const nota = rotulos[v] ? `<text class="no-nota" x="${p.x}" y="${p.y + 30}">${esc(rotulos[v])}</text>` : '';

      return `<g class="${classe}"><circle cx="${p.x}" cy="${p.y}" r="15"/><text x="${p.x}" y="${p.y + 5}">${esc(v)}</text></g>${seloFb}${nota}`;
    });

    return `<svg class="arvore-svg" viewBox="0 0 ${largura} ${alt}" role="img" aria-label="Árvore binária com ${nos.length} nós" preserveAspectRatio="xMidYMid meet">${arestas.join('')}${desenhos.join('')}</svg>`;
  }

  /* ---------- Helper para vetores ---------- */
  function vetorHTML(arr, op = {}) {
    const max = Math.max(...arr, 1);
    const comparando = new Set(op.comparando || []);
    const trocando = new Set(op.trocando || []);
    const ordenado = new Set(op.ordenado || []);
    const fora = new Set(op.fora || []);
    const faixa = op.faixa || null;

    const colunas = arr.map((v, i) => {
      let classe = 'vetor__col';
      if (comparando.has(i)) classe += ' vetor__col--comp';
      if (trocando.has(i)) classe += ' vetor__col--troc';
      if (ordenado.has(i)) classe += ' vetor__col--ord';
      if (op.ativo === i) classe += ' vetor__col--ativo';
      if (op.pivo === i) classe += ' vetor__col--pivo';
      if (op.chave === i) classe += ' vetor__col--chave';
      if (op.escrevendo === i) classe += ' vetor__col--escrita';
      if (faixa && i >= faixa[0] && i <= faixa[1]) classe += ' vetor__col--faixa';
      if (fora.has(i)) classe += ' vetor__col--fora';

      const alt = Math.round((v / max) * 78) + 8;
      return `<div class="${classe}"><span class="vetor__valor">${v}</span><div class="vetor__barra" style="height:${alt}%"></div><span class="vetor__indice">${i}</span></div>`;
    }).join('');

    return `<div class="vetor" role="img" aria-label="Vetor: ${arr.join(', ')}">${colunas}</div>`;
  }

  function seqHTML(seq) {
    if (!seq || !seq.length) return '';
    const itens = seq.map((v, i) => {
      const atual = i === seq.length - 1 ? ' visual-seq__item--atual' : '';
      return `<span class="visual-seq__item${atual}">${esc(v)}</span>`;
    }).join('<span class="visual-seq__seta">→</span>');
    return `<div class="visual-seq"><span class="visual-seq__rotulo">Visita:</span>${itens}</div>`;
  }

  /* =========================================================
     1) Nível × altura (fórmulas de árvores)
     ========================================================= */
  const arvMedidas = no('A',
    no('B', no('D'), no('E', no('G'), no('H'))),
    no('C', null, no('F')));

  const alturaDoNo = (n) => (n ? 1 + Math.max(alturaDoNo(n.e), alturaDoNo(n.d)) : 0);

  function nosDaArvore(raiz) {
    const saida = [];
    (function percorre(n, prof) {
      if (!n) return;
      saida.push({ n, nivel: prof, altura: alturaDoNo(n) - 1 });
      percorre(n.e, prof + 1);
      percorre(n.d, prof + 1);
    })(raiz, 0);
    return saida;
  }

  function framesMedidas(tipo) {
    const lista = nosDaArvore(arvMedidas);
    const ehNivel = tipo === 'nivel';
    const frames = [{
      titulo: ehNivel ? 'Contando níveis' : 'Contando alturas',
      texto: ehNivel
        ? 'O <strong>nível</strong> conta ligações da raiz até o nó (de cima para baixo).'
        : 'A <strong>altura</strong> conta ligações do nó até sua folha mais distante (de baixo para cima).',
      arvore: arvMedidas,
    }];

    lista.forEach((item) => {
      const v = item.n.v;
      const rotulo = ehNivel ? `nível ${item.nivel}` : `altura ${item.altura}`;
      frames.push({
        titulo: `Nó ${v} · ${rotulo}`,
        texto: ehNivel
          ? `Da raiz <strong>A</strong> até <strong>${v}</strong>: ${item.nivel} ligação(ões).`
          : `De <strong>${v}</strong> até a folha mais distante: ${item.altura} ligação(ões).`,
        arvore: arvMedidas,
        realce: { ativos: [v], rotulos: { [v]: rotulo } },
      });
    });

    const todos = {};
    lista.forEach((item) => {
      todos[item.n.v] = ehNivel ? `n${item.nivel}` : `h${item.altura}`;
    });
    frames.push({
      titulo: 'Conferindo a árvore inteira',
      texto: ehNivel
        ? 'Raiz = nível 0; filhos = 1; netos = 2; bisnetos = 3.'
        : 'Folha = altura 0; para os demais, altura = 1 + max(altura esq, altura dir).',
      arvore: arvMedidas,
      realce: { rotulos: todos },
    });
    return frames;
  }

  /* =========================================================
     2) Caminhamentos (DFS e BFS)
     ========================================================= */
  const arvCaminho = no('A',
    no('B', no('D'), no('E', no('G'), no('H'))),
    no('C', null, no('F')));

  const modosCaminho = {
    pre: { nome: 'Pré-ordem', ordem: 'Raiz → esquerda → direita' },
    em: { nome: 'Em ordem', ordem: 'Esquerda → raiz → direita' },
    pos: { nome: 'Pós-ordem', ordem: 'Esquerda → direita → raiz' },
    bfs: { nome: 'Por níveis (BFS)', ordem: 'Fila: nível 0, 1, 2...' },
  };

  function sequenciaCaminhamento(tipo) {
    const saida = [];
    if (tipo === 'bfs') {
      const fila = [arvCaminho];
      while (fila.length) {
        const atual = fila.shift();
        saida.push(atual.v);
        if (atual.e) fila.push(atual.e);
        if (atual.d) fila.push(atual.d);
      }
      return saida;
    }
    (function visita(n) {
      if (!n) return;
      if (tipo === 'pre') saida.push(n.v);
      visita(n.e);
      if (tipo === 'em') saida.push(n.v);
      visita(n.d);
      if (tipo === 'pos') saida.push(n.v);
    })(arvCaminho);
    return saida;
  }

  function framesCaminhamento(tipo) {
    const seq = sequenciaCaminhamento(tipo);
    const m = modosCaminho[tipo];
    const frames = [{
      titulo: 'Árvore de exemplo',
      texto: `${m.nome}: <strong>${m.ordem}</strong>. Use os botões para visitar um nó por vez.`,
      arvore: arvCaminho,
    }];
    seq.forEach((v, i) => {
      frames.push({
        titulo: `Passo ${i + 1} · visitar ${v}`,
        texto: `${m.nome} (${m.ordem}): o ${i + 1}º nó visitado é <strong>${v}</strong>.`,
        arvore: arvCaminho,
        realce: { ativos: [v], visitados: seq.slice(0, i) },
        seq: seq.slice(0, i + 1),
      });
    });
    frames.push({
      titulo: 'Caminhamento completo',
      texto: `Sequência final: <strong>${seq.join(' → ')}</strong>.`,
      arvore: arvCaminho,
      realce: { visitados: seq },
      seq,
    });
    return frames;
  }

  /* =========================================================
     3) ABB — busca e inserção
     ========================================================= */
  const arvABB = no(10, no(5, no(3), no(7)), no(15, no(12), no(20)));

  function framesABB(modo) {
    const inserir = modo === 'insere8';
    const alvo = modo === 'busca13' ? 13 : inserir ? 8 : 12;
    const frames = [{
      titulo: inserir ? 'Árvore para inserção' : 'Árvore para busca',
      texto: inserir
        ? `Vamos inserir <strong>${alvo}</strong>. O caminho é o mesmo da busca, até encontrar uma posição vazia.`
        : `Vamos procurar <strong>${alvo}</strong>. A cada nó, comparamos e escolhemos esquerda ou direita.`,
      arvore: arvABB,
    }];

    let atual = arvABB;
    const visitados = [];
    while (atual) {
      const v = atual.v;
      let texto;
      if (alvo === v) texto = `<strong>${alvo} = ${v}</strong>: valor encontrado!`;
      else if (alvo < v) texto = `<strong>${alvo} &lt; ${v}</strong>: siga para a subárvore <strong>esquerda</strong>.`;
      else texto = `<strong>${alvo} &gt; ${v}</strong>: siga para a subárvore <strong>direita</strong>.`;

      frames.push({
        titulo: `Comparar com ${v}`,
        texto,
        arvore: arvABB,
        realce: { ativos: [v], visitados: visitados.slice() },
      });
      visitados.push(v);
      if (alvo === v) break;
      atual = alvo < v ? atual.e : atual.d;
    }

    if (inserir) {
      const copia = clonar(arvABB);
      let n = copia;
      while (true) {
        if (alvo < n.v) {
          if (n.e) n = n.e; else { n.e = no(alvo); break; }
        } else {
          if (n.d) n = n.d; else { n.d = no(alvo); break; }
        }
      }
      frames.push({
        titulo: `${alvo} inserido como folha`,
        texto: `Caminho percorrido: <strong>${visitados.join(' → ')}</strong>. O ${alvo} vira filho direito do nó 7.`,
        arvore: copia,
        realce: { novo: alvo, visitados },
      });
    } else {
      const achou = visitados.includes(alvo);
      frames.push({
        titulo: achou ? 'Encontrado!' : 'Não encontrado',
        texto: achou
          ? `Foram comparados apenas ${visitados.length} nós: <strong>${visitados.join(' → ')}</strong>. Os demais nem foram visitados.`
          : `O caminho <strong>${visitados.join(' → ')}</strong> terminou em uma posição vazia: <strong>${alvo}</strong> não está na árvore.`,
        arvore: arvABB,
        realce: { visitados },
      });
    }
    return frames;
  }

  /* =========================================================
     4) AVL — quatro casos de rotação
     ========================================================= */
  const casosAVL = {
    LL: { raiz: no(30, no(20, no(10))), alvo: 30, passos: [[30, 'dir']], nome: 'esquerda da esquerda' },
    LR: { raiz: no(30, no(10, null, no(20))), alvo: 30, passos: [[10, 'esq'], [30, 'dir']], nome: 'direita da esquerda' },
    RR: { raiz: no(10, null, no(20, null, no(30))), alvo: 10, passos: [[10, 'esq']], nome: 'direita da direita' },
    RL: { raiz: no(10, null, no(30, no(20))), alvo: 10, passos: [[30, 'dir'], [10, 'esq']], nome: 'esquerda da direita' },
  };

  function framesAVL(caso) {
    const c = casosAVL[caso];
    let raiz = clonar(c.raiz);
    const fatorInicial = fb(encontrar(raiz, c.alvo));
    const dupla = c.passos.length === 2;
    const frames = [{
      titulo: `Antes · caso ${caso}`,
      texto: `Crescimento na <strong>${c.nome}</strong>: o nó ${c.alvo} tem FB = <strong>${fatorInicial > 0 ? '+' + fatorInicial : fatorInicial}</strong>. Está fora da faixa −1..+1.`,
      arvore: clonar(raiz),
      realce: { fbs: true, desregulados: [c.alvo] },
    }];

    c.passos.forEach(([alvoGiro, giro], i) => {
      raiz = girar(raiz, alvoGiro, giro);
      const lado = giro === 'dir' ? 'direita' : 'esquerda';
      const texto = dupla && i === 0
        ? `1ª rotação à <strong>${lado}</strong>: o “zig-zag” vira uma linha reta, preparando a segunda rotação.`
        : dupla
          ? `2ª rotação à <strong>${lado}</strong>: o nó do meio sobe e a árvore fica balanceada.`
          : `Rotação simples à <strong>${lado}</strong>: o filho sobe e o antigo pai desce. A propriedade de ABB é mantida.`;
      frames.push({
        titulo: `Rotação ${i + 1} · à ${lado}`,
        texto,
        arvore: clonar(raiz),
        realce: { fbs: true },
      });
    });

    frames.push({
      titulo: 'Depois · balanceada',
      texto: 'Agora <strong>todos</strong> os nós têm FB entre −1 e +1 e a altura volta a ser O(log n).',
      arvore: clonar(raiz),
      realce: { fbs: true },
    });
    return frames;
  }

  /* =========================================================
     5) Ordenação — mesmos dados, cinco algoritmos
     ========================================================= */
  const baseOrdenacao = [5, 3, 8, 1, 2];

  function framesOrdenacao(algo) {
    const a = baseOrdenacao.slice();
    const n = a.length;
    const frames = [];
    let comp = 0;
    let trocas = 0;

    const add = (titulo, texto, destaque = {}) => {
      frames.push({
        vetor: a.slice(),
        titulo,
        texto,
        destaque,
        metricas: { comp, trocas },
      });
    };
    const troca = (i, j) => {
      [a[i], a[j]] = [a[j], a[i]];
      trocas++;
    };
    const todos = () => a.map((_, i) => i);

    add('Vetor inicial', `Vamos ordenar <strong>[${a.join(', ')}]</strong> em ordem crescente.`);

    if (algo === 'bubble') {
      const ord = [];
      for (let passo = 0; passo < n - 1; passo++) {
        let mudou = false;
        for (let j = 0; j < n - 1 - passo; j++) {
          comp++;
          const maior = a[j] > a[j + 1];
          add(`Comparar ${a[j]} e ${a[j + 1]}`,
            maior ? `<strong>${a[j]} &gt; ${a[j + 1]}</strong>: estão fora de ordem.`
                  : `<strong>${a[j]} ≤ ${a[j + 1]}</strong>: não precisa trocar.`,
            { comparando: [j, j + 1], ordenado: ord });
          if (maior) {
            troca(j, j + 1);
            mudou = true;
            add('Trocar adjacentes', `Trocamos e o maior avança uma posição: <strong>${a[j]} | ${a[j + 1]}</strong>.`,
              { trocando: [j, j + 1], ordenado: ord });
          }
        }
        ord.unshift(n - 1 - passo);
        add(`Fim da passagem ${passo + 1}`,
          `O maior restante, <strong>${a[n - 1 - passo]}</strong>, está na posição definitiva.`,
          { ordenado: ord });
        if (!mudou) {
          add('Sem trocas: encerrar', 'Nenhuma troca nesta passagem → o vetor já está ordenado.', { ordenado: ord });
          break;
        }
      }
    }

    if (algo === 'insertion') {
      const ord = [0];
      add('Primeira posição', 'O primeiro elemento já forma uma parte ordenada.', { ordenado: ord });
      for (let i = 1; i < n; i++) {
        const key = a[i];
        add(`Pegar chave ${key}`, `Vamos inserir <strong>${key}</strong> na parte ordenada.`, { chave: i, ordenado: ord });
        let j = i - 1;
        while (j >= 0 && a[j] > key) {
          comp++;
          add(`Comparar ${a[j]} com ${key}`, `<strong>${a[j]} &gt; ${key}</strong>: desloca ${a[j]} para a direita.`,
            { comparando: [j], chave: j + 1, ordenado: ord });
          a[j + 1] = a[j];
          trocas++;
          add('Deslocar', `Posição ${j + 1} recebe o valor <strong>${a[j + 1]}</strong>.`,
            { trocando: [j, j + 1], chave: j + 1, ordenado: ord });
          j--;
        }
        a[j + 1] = key;
        add(`Inserir ${key} na posição ${j + 1}`, 'Achamos o lugar: os maiores ficaram à direita da chave.',
          { trocando: [j + 1], chave: j + 1, ordenado: ord });
        ord.push(i);
      }
    }

    if (algo === 'selection') {
      const ord = [];
      for (let i = 0; i < n - 1; i++) {
        let menor = i;
        add(`Passagem ${i + 1}`, `Procurando o menor a partir da posição <strong>${i}</strong>.`, { comparando: [i], ordenado: ord });
        for (let j = i + 1; j < n; j++) {
          comp++;
          const novo = a[j] < a[menor];
          add(`Comparar ${a[j]} com ${a[menor]}`,
            novo ? `<strong>${a[j]} &lt; ${a[menor]}</strong>: novo menor encontrado.` : 'Não é menor que o atual.',
            { comparando: [j, menor], ordenado: ord });
          if (novo) menor = j;
        }
        add(`Menor = ${a[menor]}`, `Posição do menor: <strong>${menor}</strong>.`, { comparando: [menor], ordenado: ord });
        if (menor !== i) {
          troca(i, menor);
          add('Trocar com a posição atual', `Uma única troca nesta passagem: <strong>${a[i]}</strong> entra na posição ${i}.`,
            { trocando: [i, menor], ordenado: ord });
        }
        ord.push(i);
      }
    }

    if (algo === 'quick') {
      function dividir(ini, fim) {
        const pivo = a[fim];
        add(`Pivô = ${pivo}`, `Intervalo [${ini}..${fim}]. O pivô é o último elemento.`, { pivo: fim, faixa: [ini, fim] });
        let i = ini - 1;
        for (let j = ini; j < fim; j++) {
          comp++;
          const vai = a[j] <= pivo;
          add(`Comparar ${a[j]} com pivô ${pivo}`,
            vai ? `<strong>${a[j]} ≤ ${pivo}</strong>: fica na parte dos menores.` : `<strong>${a[j]} &gt; ${pivo}</strong>: fica na parte dos maiores.`,
            { comparando: [j], pivo: fim, faixa: [ini, fim] });
          if (vai) {
            i++;
            if (i !== j) troca(i, j);
            add('Avançar fronteira dos menores', `Fronteira agora na posição <strong>${i}</strong>.`,
              { trocando: [i], pivo: fim, faixa: [ini, fim] });
          }
        }
        if (i + 1 !== fim) troca(i + 1, fim);
        add(`Pivô ${pivo} na posição ${i + 1}`, 'O pivô está no lugar definitivo; a divisão continua nas duas metades.',
          { pivo: i + 1, faixa: [ini, fim] });
        return i + 1;
      }
      function quick(ini, fim) {
        if (ini > fim) return;
        if (ini === fim) {
          add(`Elemento ${a[ini]} isolado`, 'Intervalo de um elemento: já está ordenado.', { ordenado: [ini] });
          return;
        }
        const p = dividir(ini, fim);
        quick(ini, p - 1);
        quick(p + 1, fim);
      }
      quick(0, n - 1);
    }

    if (algo === 'merge') {
      function mergeSort(ini, fim) {
        if (ini >= fim) return;
        const meio = Math.floor((ini + fim) / 2);
        add(`Dividir [${ini}..${fim}]`, `Metades: <strong>[${ini}..${meio}]</strong> e <strong>[${meio + 1}..${fim}]</strong>.`,
          { faixa: [ini, fim] });
        mergeSort(ini, meio);
        mergeSort(meio + 1, fim);

        const esq = a.slice(ini, meio + 1);
        const dir = a.slice(meio + 1, fim + 1);
        add(`Intercalar [${esq.join(', ')}] e [${dir.join(', ')}]`, 'Sempre escolha o menor entre as duas pontas.',
          { faixa: [ini, fim], comparando: [ini] });
        let i = 0, j = 0, k = ini;
        while (i < esq.length && j < dir.length) {
          comp++;
          const daEsq = esq[i] <= dir[j];
          add(`Comparar ${esq[i]} e ${dir[j]}`, `Escolhe da <strong>${daEsq ? 'esquerda' : 'direita'}</strong> (empate vai para a esquerda → estabilidade).`,
            { faixa: [ini, fim], comparando: [k] });
          a[k] = daEsq ? esq[i++] : dir[j++];
          trocas++;
          add(`Escrever ${a[k]} na posição ${k}`, 'O menor valor encontrado é copiado para o vetor.',
            { faixa: [ini, fim], escrevendo: k });
          k++;
        }
        while (i < esq.length) {
          a[k] = esq[i++]; trocas++;
          add(`Copiar ${a[k]}`, 'Sobrou elementos apenas na metade esquerda.', { faixa: [ini, fim], escrevendo: k });
          k++;
        }
        while (j < dir.length) {
          a[k] = dir[j++]; trocas++;
          add(`Copiar ${a[k]}`, 'Sobrou elementos apenas na metade direita.', { faixa: [ini, fim], escrevendo: k });
          k++;
        }
        add(`Parte [${ini}..${fim}] ordenada`, `Resultado: <strong>[${a.slice(ini, fim + 1).join(', ')}]</strong>.`,
          { faixa: [ini, fim] });
      }
      mergeSort(0, n - 1);
    }

    add('Vetor ordenado', `Resultado final: <strong>[${a.join(', ')}]</strong>.`, { ordenado: todos() });
    return frames;
  }

  /* =========================================================
     6) Busca sequencial × binária
     ========================================================= */
  const vetorBusca = [10, 20, 30, 40, 50, 60, 70, 80];

  function framesBusca(modo) {
    const seq = modo.startsWith('seq');
    const alvo = modo.endsWith('35') ? 35 : 70;
    const a = vetorBusca.slice();
    const n = a.length;
    const frames = [];
    let comp = 0;
    const add = (titulo, texto, destaque = {}) => {
      frames.push({ vetor: a.slice(), titulo, texto, destaque, metricas: { comp } });
    };

    add('Vetor preparado', seq
      ? `Busca <strong>sequencial</strong> do valor ${alvo}: compara um por um, do início ao fim.`
      : `Busca <strong>binária</strong> do valor ${alvo}: o vetor está ordenado, então podemos descartar metades.`);

    if (seq) {
      for (let i = 0; i < n; i++) {
        comp++;
        const achou = a[i] === alvo;
        add(`Comparar V[${i}] = ${a[i]}`, achou
          ? `<strong>${a[i]} = ${alvo}</strong>: encontrado no índice ${i}.`
          : `<strong>${a[i]} ≠ ${alvo}</strong>: continue para a próxima posição.`,
          { ativo: i, fora: a.map((_, k) => k).filter((k) => k !== i) });
        if (achou) break;
      }
      if (!a.includes(alvo)) {
        add('Fim do vetor', `<strong>${alvo}</strong> não está na lista: foram necessárias ${comp} comparações.`,
          { fora: todosFora(n) });
      }
    } else {
      let ini = 0, fim = n - 1;
      let achou = false;
      while (ini <= fim) {
        const meio = Math.floor((ini + fim) / 2);
        comp++;
        const v = a[meio];
        const fora = a.map((_, k) => k).filter((k) => k < ini || k > fim);
        if (v === alvo) {
          achou = true;
          add(`Meio = V[${meio}] = ${v}`, `<strong>${v} = ${alvo}</strong>: encontrado com ${comp} comparação(ões).`,
            { ativo: meio, faixa: [ini, fim], fora });
          break;
        }
        add(`Meio = V[${meio}] = ${v}`, v < alvo
          ? `<strong>${v} &lt; ${alvo}</strong>: descarte a metade esquerda; novo intervalo [${meio + 1}..${fim}].`
          : `<strong>${v} &gt; ${alvo}</strong>: descarte a metade direita; novo intervalo [${ini}..${meio - 1}].`,
          { ativo: meio, faixa: [ini, fim], fora });
        if (v < alvo) ini = meio + 1; else fim = meio - 1;
      }
      if (!achou) {
        add('Intervalo vazio', `<strong>${alvo}</strong> não existe no vetor: ${comp} comparações bastaram para concluir.`,
          { fora: todosFora(n) });
      }
    }
    return frames;
  }

  const todosFora = (n) => Array.from({ length: n }, (_, i) => i);

  /* =========================================================
     Registro dos laboratórios
     ========================================================= */
  const DEMOS = {
    medidas: {
      variantes: [
        { id: 'nivel', label: 'Níveis' },
        { id: 'altura', label: 'Alturas' },
      ],
      gerar: framesMedidas,
    },
    caminhamento: {
      variantes: [
        { id: 'pre', label: 'Pré-ordem' },
        { id: 'em', label: 'Em ordem' },
        { id: 'pos', label: 'Pós-ordem' },
        { id: 'bfs', label: 'Por níveis' },
      ],
      gerar: framesCaminhamento,
    },
    abb: {
      variantes: [
        { id: 'busca12', label: 'Buscar 12' },
        { id: 'busca13', label: 'Buscar 13' },
        { id: 'insere8', label: 'Inserir 8' },
      ],
      gerar: framesABB,
    },
    avl: {
      variantes: [
        { id: 'LL', label: 'LL' },
        { id: 'LR', label: 'LR' },
        { id: 'RR', label: 'RR' },
        { id: 'RL', label: 'RL' },
      ],
      gerar: framesAVL,
    },
    ordenacao: {
      variantes: [
        { id: 'bubble', label: 'Bubble' },
        { id: 'insertion', label: 'Insertion' },
        { id: 'selection', label: 'Selection' },
        { id: 'quick', label: 'Quick' },
        { id: 'merge', label: 'Merge' },
      ],
      gerar: framesOrdenacao,
    },
    busca: {
      variantes: [
        { id: 'seq70', label: 'Seq. · 70' },
        { id: 'bin70', label: 'Bin. · 70' },
        { id: 'seq35', label: 'Seq. · 35' },
        { id: 'bin35', label: 'Bin. · 35' },
      ],
      gerar: framesBusca,
    },
  };

  const ativos = new Set();

  function iniciar(el, id, opts = {}) {
    const demo = DEMOS[id];
    if (!demo) return;

    const variantes = demo.variantes;
    let atual = variantes.some((v) => v.id === opts.variante) ? opts.variante : variantes[0].id;
    let frames = [];
    let indice = 0;
    let timer = null;

    const caixaVariantes = el.querySelector('.visual__variantes');
    const palco = el.querySelector('.visual__palco');
    const estado = el.querySelector('.visual__estado');
    const contador = el.querySelector('.visual__contador');
    const btnPlay = el.querySelector('[data-acao="play"]');
    const btnAntes = el.querySelector('[data-acao="anterior"]');
    const btnDepois = el.querySelector('[data-acao="proxima"]');

    function parar() {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
      btnPlay.textContent = '▶';
      btnPlay.setAttribute('aria-label', 'Reproduzir passos');
    }
    ativos.add(parar);

    function montarVariantes() {
      caixaVariantes.innerHTML = variantes.map((v) => `
        <button type="button" class="visual__chip${v.id === atual ? ' visual__chip--ativo' : ''}"
          data-var="${esc(v.id)}" aria-pressed="${v.id === atual}">${esc(v.label)}</button>
      `).join('');
      caixaVariantes.querySelectorAll('[data-var]').forEach((btn) => {
        btn.addEventListener('click', () => {
          parar();
          atual = btn.dataset.var;
          frames = demo.gerar(atual);
          indice = 0;
          montarVariantes();
          desenhar();
        });
      });
    }

    function desenhar() {
      const f = frames[indice];
      const arvore = f.arvore ? arvoreSVG(f.arvore, f.realce || {}) : '';
      const vetor = f.vetor ? vetorHTML(f.vetor, f.destaque || {}) : '';
      palco.innerHTML = arvore + vetor + seqHTML(f.seq);

      const metricas = f.metricas
        ? `<span class="visual__metricas">${f.metricas.comp} comparação(ões)${f.metricas.trocas !== undefined ? ' · ' + f.metricas.trocas + ' movimento(s)' : ''}</span>`
        : '';
      estado.innerHTML = `<strong>${f.titulo}</strong><span>${f.texto}${metricas}</span>`;
      contador.textContent = `${indice + 1} / ${frames.length}`;
      btnAntes.disabled = indice === 0;
      btnDepois.disabled = indice === frames.length - 1;
    }

    function ir(delta) {
      indice = Math.max(0, Math.min(frames.length - 1, indice + delta));
      desenhar();
      if (indice === frames.length - 1) parar();
    }

    el.querySelectorAll('[data-acao]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const acao = btn.dataset.acao;
        if (acao === 'anterior') ir(-1);
        if (acao === 'proxima') ir(1);
        if (acao === 'reiniciar') { parar(); indice = 0; desenhar(); }
        if (acao === 'play') {
          if (timer) {
            parar();
          } else {
            if (indice === frames.length - 1) indice = 0;
            btnPlay.textContent = '⏸';
            btnPlay.setAttribute('aria-label', 'Pausar passos');
            timer = setInterval(() => ir(1), 950);
            desenhar();
          }
        }
      });
    });

    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); ir(1); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); ir(-1); }
    });

    frames = demo.gerar(atual);
    montarVariantes();
    desenhar();
  }

  function pararTodos() {
    ativos.forEach((parar) => parar());
    ativos.clear();
  }

  return { iniciar, pararTodos };
})();
