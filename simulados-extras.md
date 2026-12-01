# Simulados extras: Avaliação Final de Tecnologias Web

Questões novas no mesmo formato do [simulado oficial](https://barbaratieko.github.io/tecweb/simulado/24_1_tecweb_af_simulado.pdf), feitas para treinar sobre o **Projeto 2 (Necessaire Virtual)**. Cada simulado tem uma Questão 1 (backend, 4,5 pontos) e uma Questão 2 (frontend, 5,0 pontos), como na prova.

**Como usar**

- Faça cada simulado numa branch descartável, para não bagunçar o código do simulado oficial:
  ```powershell
  git switch main
  git switch -c treino-cupons      # um nome por simulado
  ```
- Cronometre: a prova tem tempo limitado. Tente fazer cada simulado em **até 2h30**.
- Não abra as dicas antes de tentar. Elas estão escondidas em "💡 Dica" e só dão a direção, não a resposta.
- Faça os commits com as mensagens pedidas, para treinar o hábito.
- Ao terminar, volte para a `main` (`git switch main`). A branch de treino pode ser apagada depois (`git branch -D treino-cupons`).

> ⚠️ Os testes de backend alteram o `db.sqlite3`. Se os dados de treino atrapalharem, apague os registros pelo admin ou pelo `python manage.py shell`.

## Sumário

- [Simulado A: Cupons de desconto](#simulado-a-cupons-de-desconto): POST com corpo, GET com busca, DELETE, validação com 400
- [Simulado B: Caixa de sugestões](#simulado-b-caixa-de-sugestões): `auto_now_add`, ordenação, PATCH, lista com `useEffect`
- [Simulado C: Resumo da necessaire](#simulado-c-resumo-da-necessaire): endpoint de contagem, filtros por query string, cards no React
- [O que cada simulado treina](#o-que-cada-simulado-treina)

---

# Simulado A: Cupons de desconto

## Questão 1 (4,5 pontos)

Queremos cadastrar cupons de desconto que as usuárias da Necessaire Virtual podem usar em lojas parceiras.

### 1.1 Criando o modelo `Cupom` (0,5 ponto)

Crie um modelo chamado `Cupom` com os seguintes campos:

- `codigo` (CharField)
  - Código do cupom, por exemplo `BATOM10`
  - Máximo de 20 caracteres
  - **Não pode haver dois cupons com o mesmo código no banco**
- `desconto` (IntegerField)
  - Porcentagem de desconto, por exemplo `10`
- `ativo` (BooleanField)
  - Valor padrão deve ser `True`

O modelo não deve possuir nenhum campo adicional. Realize as migrações necessárias.

Commit: **"Modelo Cupom criado"**

<details><summary>💡 Dica</summary>

Existe uma opção de campo que faz o **banco** recusar valores repetidos. Procure em *Model field reference → Field options*.
</details>

### 1.2 Implementando POST com corpo na resposta (1 ponto)

Crie uma rota `api/cupons/` que, ao receber um **POST**, salve um novo cupom.

- A requisição recebe um JSON com `codigo` e `desconto`.
- **Diferente do simulado oficial**: a resposta deve ter status **201** e, no corpo, o **cupom criado** em JSON, com os campos `id`, `codigo`, `desconto` e `ativo`.

Exemplo:
```
POST /api/cupons/
{"codigo": "BATOM10", "desconto": 10}

→ 201 Created
{"id": 1, "codigo": "BATOM10", "desconto": 10, "ativo": true}
```

Commit: **"Post de cupom implementado"**

<details><summary>💡 Dica</summary>

Você vai precisar de um serializer. O `create` devolve o objeto criado: guarde ele numa variável. Compare com o POST do `api_necessaire`.
</details>

### 1.3 Implementando GET com busca (1 ponto)

Na mesma rota `api/cupons/`, um **GET** deve retornar a lista de cupons **ativos**.

- Use um serializer. Os campos são `id`, `codigo`, `desconto` e `ativo`.
- Se a URL tiver o parâmetro `?busca=`, retorne só os cupons ativos cujo `codigo` **contenha** o texto buscado, **sem diferenciar maiúsculas de minúsculas**.
- Sem `?busca=`, retorne todos os ativos.
- Lista vazia se não houver nenhum.

Exemplos:
```
GET /api/cupons/              → todos os ativos
GET /api/cupons/?busca=batom  → BATOM10, BATOM20... (mas não RIMEL15)
```

Commit: **"Get de cupons implementado"**

<details><summary>💡 Dica</summary>

Query string é diferente de `request.data`. Veja como o seu `api_necessaire` lê o `?status=`. Para "contém, sem diferenciar maiúsculas", procure *field lookups* na documentação de queries do Django.
</details>

### 1.4 Implementando DELETE (1 ponto)

Crie uma rota `api/cupons/<int:cupom_id>/` que, ao receber um **DELETE**, apague o cupom do banco.

- Se o cupom não existir: status **404**.
- Se existir: apagar e responder com status **204** e nada no corpo.

Commit: **"Delete de cupom implementado"**

### 1.5 Validando (1 ponto)

Atualize o POST de `api/cupons/`:

- Se já existir um cupom com o mesmo `codigo`, **não** crie outro. Responda com status **400** e o corpo `{"erro": "Cupom já existe"}`.
- Se o `desconto` não estiver entre **1 e 100** (inclusive), responda com status **400** e o corpo `{"erro": "Desconto inválido"}`.
- Se estiver tudo certo, o comportamento continua o do 1.2.

Commit: **"Validação de cupom implementada"**

<details><summary>💡 Dica</summary>

- O `unique=True` do 1.1 faz o **banco** dar erro em duplicado, mas aí vira um 500. Verifique **antes** de criar, como no 2.5 do simulado oficial.
- Atenção: o `desconto` pode chegar como texto, dependendo de quem manda a requisição. Pense em `int(...)`.
- Status 400 no DRF: `status.HTTP_400_BAD_REQUEST`. O corpo é um dicionário Python passado ao `Response`.
</details>

## Questão 2 (5,0 pontos)

Deixe o backend rodando. Tudo nesta questão fica na **página principal** do Projeto 2, sem remover nada que já existe.

### 2.1 Formulário de cupom (1 ponto)

Crie um formulário com:
- um campo de texto para o código;
- um campo **numérico** para o desconto;
- um botão "Criar cupom".

Use algum CSS para deixar apresentável.

Commit: **"Formulário de cupom criado"**

### 2.2 Listando os cupons (1,5 ponto)

Abaixo do formulário, mostre a lista de cupons ativos vindos de `GET api/cupons/`.

- Cada cupom aparece como `CODIGO: X% de desconto`.
- A lista deve ser carregada **uma vez** quando a página abre.
- Ao criar um cupom pelo formulário (POST em `api/cupons/`), a lista deve ser **atualizada** sem recarregar a página, e os campos devem ser limpos.
- Se não houver cupons, mostre o texto "Nenhum cupom cadastrado".

Commit: **"Lista de cupons implementada"**

<details><summary>💡 Dica</summary>

- "Carregar uma vez quando a página abre" é o trabalho do `useEffect` com a lista de dependências vazia.
- `map` + `key`. A `key` pode usar o `id`.
- Para mostrar uma coisa **ou** outra, pense no ternário.
- Para atualizar a lista depois do POST, você tem duas opções: chamar de novo a função que faz o GET, ou usar o cupom que o POST devolve (1.2) e acrescentar no estado.
</details>

### 2.3 Removendo cupons (1 ponto)

Cada cupom da lista deve ter um botão "Remover" que faz um DELETE em `api/cupons/<id>/` e tira o cupom da lista.

Commit: **"Remoção de cupom implementada"**

<details><summary>💡 Dica</summary>

O `onClick` precisa saber **qual** cupom remover. Uma arrow function no `onClick` resolve: `onClick={() => ...}`.
</details>

### 2.4 Mensagem de erro (1,5 ponto)

Quando o POST falhar (por exemplo, cupom repetido ou desconto inválido, do 1.5), mostre na tela a mensagem de erro que o **backend** devolveu, **em vermelho**.

- Ao criar um cupom com sucesso, a mensagem de erro deve sumir.
- Quando o usuário voltar a digitar no campo do código, a mensagem de erro também deve sumir.

Commit: **"Mensagem de erro implementada"**

<details><summary>💡 Dica</summary>

No axios, o erro do `.catch` tem a resposta do servidor dentro: procure por `error.response` na documentação do axios (*Handling Errors*). O resto é renderização condicional, como no 3.3 do simulado oficial.
</details>

---

# Simulado B: Caixa de sugestões

## Questão 1 (4,5 pontos)

Queremos que as usuárias mandem sugestões de produtos para a equipe da Necessaire Virtual.

### 1.1 Criando o modelo `Sugestao` (0,5 ponto)

Crie um modelo chamado `Sugestao` com os campos:

- `autora` (CharField, máximo de 100 caracteres)
- `texto` (**TextField**): o texto da sugestão, sem limite de tamanho
- `lida` (BooleanField): valor padrão `False`
- `criada_em` (DateTimeField): preenchida **automaticamente** com a data e hora de criação; o usuário nunca envia esse campo

Nenhum campo adicional. Faça as migrações.

Commit: **"Modelo Sugestao criado"**

<details><summary>💡 Dica</summary>

O `DateTimeField` tem uma opção que preenche sozinha a data **só na criação**. Tem outra parecida que atualiza a cada `save()`: cuidado para não confundir.
</details>

### 1.2 POST (1 ponto)

Rota `api/sugestoes/`, método **POST**:

- Recebe JSON com `autora` e `texto`.
- Salva no banco.
- Responde **201** com a sugestão criada no corpo: `id`, `autora`, `texto`, `lida` e `criada_em`.

Commit: **"Post de sugestão implementado"**

### 1.3 GET ordenado e filtrado (1 ponto)

Rota `api/sugestoes/`, método **GET**:

- Retorna todas as sugestões, das **mais recentes para as mais antigas**.
- Se a URL tiver `?lida=false`, retorna só as **não lidas**. Se tiver `?lida=true`, só as lidas.
- Use serializer.

Commit: **"Get de sugestões implementado"**

<details><summary>💡 Dica</summary>

- Ordenação decrescente no ORM: veja `order_by` e o que o `-` faz.
- O valor da query string chega como **texto** (`'false'`), não como booleano. Compare com strings.
</details>

### 1.4 PATCH para marcar como lida (1 ponto)

Rota `api/sugestoes/<int:sugestao_id>/`, método **PATCH**:

- Sem corpo na requisição.
- Se a sugestão não existir: **404**.
- Se existir: `lida` passa a ser `True`, e a resposta é **200** com a sugestão atualizada no corpo.

Commit: **"Patch de sugestão implementado"**

### 1.5 DELETE e validação (1 ponto)

Na mesma rota `api/sugestoes/<int:sugestao_id>/`:

- **DELETE**: apaga e responde **204** sem corpo (404 se não existir).
- No POST de `api/sugestoes/`: se `texto` vier vazio ou só com espaços, responda **400** com `{"erro": "Texto obrigatório"}` e não salve nada.

Commit: **"Delete e validação de sugestão implementados"**

<details><summary>💡 Dica</summary>

Uma view pode tratar vários métodos na mesma rota: `@api_view([...])` + `if request.method == ...`. Para "só espaços", veja o que o `.strip()` faz com uma string.
</details>

## Questão 2 (5,0 pontos)

### 2.1 Formulário de sugestão (1 ponto)

Na página principal, crie um formulário com um campo de texto para o nome da autora, um **`<textarea>`** para a sugestão e um botão "Enviar sugestão". Use CSS.

Commit: **"Formulário de sugestão criado"**

### 2.2 Enviando e listando (1,5 ponto)

- Ao enviar, faça POST em `api/sugestoes/`. Quando terminar, imprima no console "Sugestão enviada", limpe os campos e mostre a mensagem "Obrigada pela sugestão!".
- Abaixo do formulário, liste as sugestões de `GET api/sugestoes/` (carregada ao abrir a página e atualizada depois de cada envio). Cada uma mostra autora e texto.

Commit: **"Envio e lista de sugestões implementados"**

### 2.3 Marcando como lida (1,5 ponto)

- Cada sugestão **não lida** tem um botão "Marcar como lida" que faz PATCH em `api/sugestoes/<id>/` e atualiza a lista.
- Sugestões lidas aparecem com **estilo diferente** (por exemplo, texto cinza ou riscado) e **sem** o botão.

Commit: **"Marcar como lida implementado"**

<details><summary>💡 Dica</summary>

Para trocar a classe CSS conforme uma condição: `className={condicao ? 'classe-a' : 'classe-b'}`. Para mostrar ou esconder o botão: `&&`.
</details>

### 2.4 Contador e filtro (1 ponto)

- Mostre acima da lista o texto `X sugestões não lidas`, calculado a partir da lista que já está no estado (**sem** nova requisição).
- Adicione um checkbox "Mostrar só não lidas". Marcado, a lista deve mostrar só as não lidas.

Commit: **"Contador e filtro implementados"**

<details><summary>💡 Dica</summary>

Os métodos de array `filter` e `length` resolvem as duas partes. O checkbox é igual ao do 3.4 do simulado oficial (`checked` / `event.target.checked`). Também dá para resolver o filtro pelo backend, com `?lida=false` (1.3). Os dois jeitos valem.
</details>

---

# Simulado C: Resumo da necessaire

Este é mais curto e usa o model que **já existe** no Projeto 2 (`ItemNecessaire`). Treina endpoints que não são CRUD e ler código antigo.

## Questão 1 (4,5 pontos)

### 1.1 Endpoint de resumo (1,5 ponto)

Crie a rota `api/necessaire/resumo/`, método **GET**, que responde **200** com a quantidade de itens em cada status:

```json
{"tenho": 3, "quero": 5, "acabou": 1, "total": 9}
```

- Se não houver itens, todos os números são `0`.
- Não use serializer: monte o dicionário na mão.

Commit: **"Resumo implementado"**

<details><summary>💡 Dica</summary>

`filter(...)` + um método do QuerySet que **conta**. Atenção à ordem das rotas: `necessaire/<int:item_id>/` não conflita com `api/necessaire/resumo/`, mas pense no porquê.
</details>

### 1.2 Nota média (1,5 ponto)

Acrescente ao resumo o campo `nota_media`: a média das notas dos itens que **têm** nota, com **uma casa decimal**. Se nenhum item tiver nota, `nota_media` deve ser `null`.

```json
{"tenho": 3, "quero": 5, "acabou": 1, "total": 9, "nota_media": 4.3}
```

Commit: **"Nota média implementada"**

<details><summary>💡 Dica</summary>

Dá para resolver com Python puro (laço, soma, `len`, `round`) ou com o ORM (procure `aggregate` e `Avg`). Cuidado com divisão por zero. O `None` do Python vira `null` no JSON.
</details>

### 1.3 Validando o status no PATCH (1,5 ponto)

Altere o PATCH de `necessaire/<int:item_id>/` (que já existe): se vier um `status` diferente de `tenho`, `quero` ou `acabou`, responda **400** com `{"erro": "Status inválido"}` e **não** altere nada. O resto do comportamento continua igual.

Commit: **"Validação de status implementada"**

<details><summary>💡 Dica</summary>

Uma lista com os valores permitidos + o operador `in`. A verificação precisa vir **antes** de alterar o objeto.
</details>

## Questão 2 (5,0 pontos)

### 2.1 Cards de resumo (2 pontos)

Na página principal, mostre 4 "cards" lado a lado com os números de `GET api/necessaire/resumo/`: **Tenho**, **Quero**, **Acabou** e **Nota média**. Carregue os dados ao abrir a página. Use CSS (Flexbox ou Grid).

Commit: **"Cards de resumo criados"**

### 2.2 Nota média sem dados (1 ponto)

Se `nota_media` for `null`, o card deve mostrar "Sem notas ainda" em vez de um número vazio.

Commit: **"Nota média tratada"**

### 2.3 Componente reutilizável (2 pontos)

Transforme o card num **componente** `CartaoResumo` (em `components/CartaoResumo/index.jsx`, com o seu `index.css`) que recebe por **props** o título e o valor. A página principal deve usar `<CartaoResumo ... />` quatro vezes.

Commit: **"Componente CartaoResumo criado"**

<details><summary>💡 Dica</summary>

Veja como o `CartaoCategoria` é feito e usado na própria página `Inicio`.
</details>

---

## O que cada simulado treina

| Conteúdo | Oficial | A | B | C |
|---|:-:|:-:|:-:|:-:|
| Model novo + migração | ✅ | ✅ | ✅ | |
| `unique`, `TextField`, `auto_now_add` | | ✅ | ✅ | |
| POST sem corpo (201) | ✅ | | | |
| POST devolvendo o objeto (201 + JSON) | | ✅ | ✅ | |
| GET com serializer e `many=True` | ✅ | ✅ | ✅ | |
| Query string (`request.GET.get`) | | ✅ | ✅ | |
| `icontains`, `order_by` | | ✅ | ✅ | |
| Parâmetro na URL (`<int:>`, `<str:>`) | ✅ | ✅ | ✅ | |
| 404 com `try/except` | ✅ | ✅ | ✅ | |
| PATCH | | | ✅ | ✅ |
| DELETE (204) | | ✅ | ✅ | |
| Validação com 400 + `{"erro": ...}` | | ✅ | ✅ | ✅ |
| Resposta montada sem serializer | | | | ✅ |
| Formulário controlado + POST | ✅ | ✅ | ✅ | |
| Checkbox | ✅ | | ✅ | |
| `useEffect` + GET + `map` com `key` | | ✅ | ✅ | ✅ |
| Renderização condicional (`&&`, ternário) | ✅ | ✅ | ✅ | ✅ |
| `.catch` e `error.response` | | ✅ | | |
| `className` condicional | | | ✅ | |
| Componente com props | | | | ✅ |
