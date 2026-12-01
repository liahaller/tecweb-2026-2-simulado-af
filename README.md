# Avaliação Final

- Adicione o código referente ao projeto 2 neste repositório.
- Importante: Certifique-se de não colar o arquivo .git dos repositórios originais.
- Caso tenha realizado o deploy, faça as alterações necessárias para rodar a aplicação localmente.
    - Altere as configurações do arquivo settings.py para que o projeto rode localmente.
        - Utiliza a configuração do banco de dados SQLite3
        - Altere a variável DEBUG para True    
- Rode localmente o projeto para verificar se tudo está funcionando corretamente.
- Faça um commit.
- **Mostre para alguém até o dia 24/11 até as 11hrs validar o seu ponto**

---

# 📚 Guia de estudos: Avaliação Final de Tecnologias Web

Guia montado a partir do [site da disciplina](https://barbaratieko.github.io/tecweb/) (handouts das aulas e [simulado da AF](https://barbaratieko.github.io/tecweb/simulado/24_1_tecweb_af_simulado.pdf)) e do código do **Projeto 2: Necessaire Virtual** que está neste repositório.

## Sumário

1. [Como é a prova](#1-como-é-a-prova)
2. [Checklist do dia da prova](#2-checklist-do-dia-da-prova)
3. [Mapa do meu Projeto 2](#3-mapa-do-meu-projeto-2)
4. [Revisão por tema](#4-revisão-por-tema)
   - [HTTP](#41-http) · [Servidor em Python puro e MVC](#42-servidor-em-python-puro-get-it) · [SQL](#43-sql-e-persistência) · [Django](#44-django) · [Django REST Framework](#45-django-rest-framework) · [JavaScript](#46-javascript) · [React](#47-react) · [Docker e Postgres](#48-docker-e-postgresql) · [Deploy](#49-deploy-render)
5. [Simulado resolvido no meu projeto](#5-simulado-resolvido-no-meu-projeto)
6. [Exercícios extras para treinar](#6-exercícios-extras-para-treinar)
7. [Perguntas para a arguição oral](#7-perguntas-para-a-arguição-oral)
8. [O que eu errei no simulado](#8-o-que-eu-errei-no-simulado)
9. [Debug rápido: sintoma → causa](#9-debug-rápido-sintoma--causa)
10. [Links úteis](#10-links-úteis)

---

## 1. Como é a prova

Pelo simulado publicado no site:

| Item | Pontos | Conteúdo |
|---|---|---|
| Preparação do repositório | 0,5 | Já feito em aula: Projeto 2 copiado aqui, rodando localmente (SQLite + `DEBUG=True`) |
| Questão 1 (backend) | 4,5 | Novo **model** + **endpoints REST** com Django REST Framework, **sobre o código do Projeto 2** |
| Questão 2 (frontend) | 5,0 | **Formulário React** na página principal que consome os endpoints da Questão 1 |

**Regras importantes**

- Tem que usar o código do Projeto 2; sem ele, a questão não vale.
- **Um commit por item, com a mensagem exata que o enunciado pede** (ex.: `"Modelo EmailMarketing criado"`). Antes de sair, conferir no GitHub se tudo subiu.
- SMOWL ligado o tempo todo.
- ✅ **Pode:** documentação (Django, DRF, React, MDN), StackOverflow, handouts, códigos de aula, projetos e simulado.
- ❌ **Não pode:** IA (ChatGPT, Copilot, **nem a resposta de IA do Google**), celular, drive/OneDrive, WhatsApp, Discord, e-mail.
- Pode ter **arguição oral**: é preciso saber explicar o que escreveu.

**Peso na média** ([página de notas](https://barbaratieko.github.io/tecweb/notas/))

```
Avaliações = 0,4·AI + 0,6·AF
Média      = 0,1·Atividades + 0,5·Projetos + 0,4·Avaliações
Se Atividades, Projetos ou Avaliações < 5  →  Média = mínimo dos três
```

A AF vale 24% da média final, e **Avaliações precisa ficar ≥ 5**.

---

## 2. Checklist do dia da prova

**Antes de começar**

- [ ] `git pull` no repositório da prova.
- [ ] Backend rodando:
  ```powershell
  cd "Projeto 2/backend"
  python -m venv env                 # se ainda não existir
  .\env\Scripts\Activate.ps1          # PowerShell (no Git Bash: source env/Scripts/activate)
  pip install -r requirements.txt
  python manage.py migrate
  python manage.py runserver          # http://localhost:8000
  ```
- [ ] Frontend rodando (em outro terminal):
  ```powershell
  cd "Projeto 2/frontend/necessaire-frontend"
  npm install
  npm run dev                         # http://localhost:5173
  ```
- [ ] Conferir que `settings.py` usa SQLite localmente e `DEBUG=True` (já está assim por padrão: `dj_database_url` cai em `sqlite:///db.sqlite3` quando não há `DATABASE_URL`).
- [ ] Abrir as abas: handouts de [Django REST](https://barbaratieko.github.io/tecweb/aulas/08-django-rest/) e [React parte 4](https://barbaratieko.github.io/tecweb/aulas/10-react/parte-04-criacao-notas/), [docs de model fields](https://docs.djangoproject.com/en/stable/ref/models/fields/) e este guia.
- [ ] **VS Code com o Python certo**: `Ctrl+Shift+P` → *Python: Select Interpreter* → `Projeto 2\backend\env\Scripts\python.exe`. Sem isso, os imports ficam com linha amarela e o autocomplete (ex.: `status.HTTP_...`) não funciona.
- [ ] Abrir o DevTools do navegador (F12) nas abas **Console** e **Network** e deixar aberto a prova toda.

**Durante, para cada item**

```powershell
git add .
git commit -m "Mensagem exata do enunciado"
git push
```

- Antes de commitar, **testar** o item (navegador, página do DRF ou Postman).
- No item do model, conferir com `git status` que o arquivo novo em `migrations/` (ex.: `0002_...py`) **vai junto** no commit.
- Se o **print** do enunciado e o **texto** discordarem, seguir o texto. No simulado, a Figura 1 mostrava `204 No Content`, mas o texto pedia 201.

**Para testar a API sem frontend**: abrir a URL no navegador (o DRF mostra a página navegável, com um formulário para POST) ou usar o Postman/Thunder Client.

---

## 3. Mapa do meu Projeto 2

```
Projeto 2/
├── backend/                     Django + DRF
│   ├── projeto2/settings.py     INSTALLED_APPS, CORS, DATABASES
│   ├── projeto2/urls.py         include() de cada app
│   ├── necessaire/              ItemNecessaire: CRUD completo (GET, POST, PATCH, DELETE)
│   ├── avaliacoes/              Avaliacao: GET/POST com serializer.is_valid()
│   └── produtos/                Proxy da Makeup API (requests.get)
└── frontend/necessaire-frontend/ React + Vite + axios + react-router
    └── src/
        ├── App.jsx              rotas (BrowserRouter/Routes/Route)
        ├── utilidades.js        export const API = 'http://localhost:8000'
        ├── pages/Inicio/        PÁGINA PRINCIPAL  ← provável lugar do formulário da prova
        └── components/Avaliacoes/  ← melhor exemplo de formulário + axios.post já pronto
```

**Arquivos para usar como modelo na prova**

| Preciso de… | Copiar o padrão de… |
|---|---|
| Model com campos | [necessaire/models.py](Projeto%202/backend/necessaire/models.py) |
| Serializer | [necessaire/serializers.py](Projeto%202/backend/necessaire/serializers.py) |
| View GET+POST na mesma rota | `api_necessaire` em [necessaire/views.py](Projeto%202/backend/necessaire/views.py) |
| View com 404 / PATCH / DELETE | `api_item` em [necessaire/views.py](Projeto%202/backend/necessaire/views.py) |
| Validação com serializer | [avaliacoes/views.py](Projeto%202/backend/avaliacoes/views.py) |
| Formulário controlado + axios.post + limpar campos + mensagem | [components/Avaliacoes/index.jsx](Projeto%202/frontend/necessaire-frontend/src/components/Avaliacoes/index.jsx) |

**Endpoints atuais** (sem prefixo `api/`; a prova pode pedir rotas com `api/`, como `api/emails/`)

| Método | Rota | O que faz |
|---|---|---|
| GET | `/produtos/` | busca na Makeup API (filtros `tipo`, `marca`, `selo`, `nome`, `preco_max`) |
| GET | `/produtos/<id>/` | detalhe do produto |
| GET / POST | `/produtos/<id>/avaliacoes/` | lista / cria avaliação |
| GET / POST | `/necessaire/` | lista (filtros `status`, `produto_id`) / adiciona item |
| GET / PATCH / DELETE | `/necessaire/<id>/` | detalhe / edita / remove |

---

## 4. Revisão por tema

### 4.1 HTTP

**Requisição**

```
POST /api/emails/ HTTP/1.1          ← método, rota, versão
Host: localhost:8000                ← cabeçalhos (chave: valor)
Content-Type: application/json
                                    ← linha em branco separa cabeçalho e corpo
{"nome": "Lia", "email": "lia@x.com"}
```

**Resposta**

```
HTTP/1.1 201 Created                ← versão, código, motivo
Content-Type: application/json

<corpo>
```

**Métodos**

| Método | Uso |
|---|---|
| GET | buscar dados (não deveria alterar nada) |
| POST | criar (ou, como no simulado, executar uma ação) |
| PUT | atualizar o recurso inteiro |
| PATCH | atualizar só alguns campos |
| DELETE | apagar |

**Códigos de status mais cobrados**

| Código | Constante no DRF | Quando |
|---|---|---|
| 200 OK | `status.HTTP_200_OK` | sucesso (padrão do `Response`) |
| 201 Created | `status.HTTP_201_CREATED` | algo foi criado |
| 204 No Content | `status.HTTP_204_NO_CONTENT` | sucesso sem corpo (ex.: DELETE) |
| 303 See Other | (Get-it) | redirecionar após POST de formulário |
| 400 Bad Request | `status.HTTP_400_BAD_REQUEST` | dados inválidos |
| 404 Not Found | `raise Http404()` ou `status.HTTP_404_NOT_FOUND` | recurso não existe |
| 405 Method Not Allowed | automático no `@api_view` | método não listado no decorator |
| 500 | | erro no servidor (exceção no Python) |

**CORS**: o front (localhost:5173) e o back (localhost:8000) são origens diferentes, então o navegador bloqueia a requisição se o servidor não mandar o cabeçalho CORS. No meu projeto já está resolvido com `django-cors-headers`: `'corsheaders'` em `INSTALLED_APPS`, `CorsMiddleware` no `MIDDLEWARE` e `CORS_ORIGIN_ALLOW_ALL = True`.

### 4.2 Servidor em Python puro (Get-it)

[Aula 01](https://barbaratieko.github.io/tecweb/aulas/01-getit/): entender o que o Django faz "por baixo".

- `socket.socket(AF_INET, SOCK_STREAM)` → `bind((host, porta))` → `listen()` → `accept()` (bloqueia até alguém conectar) → `recv(1024).decode()` → `sendall(resposta.encode())` → `close()`.
- A resposta mínima é `'HTTP/1.1 200 OK\n\nHello World'`. A **linha em branco** separa cabeçalhos do corpo.
- Cada CSS, JS e imagem da página gera **uma requisição separada**.
- **Roteamento**: ler a rota na primeira linha da requisição e decidir o que responder. Arquivos estáticos são lidos em `bytes`.
- **MVC**: Model (dados, `notes.json`), View (templates HTML), Controller (o servidor escolhe a função pela rota).
- **Formulário POST**: o corpo vem como `titulo=Sorvete+de+banana&detalhes=...` (`application/x-www-form-urlencoded`), decodificado com `urllib.parse.unquote_plus`.
- **Após um POST, responder 303 + `Location: /`**: evita reenviar o formulário ao recarregar a página.

### 4.3 SQL e persistência

[Aula 03](https://barbaratieko.github.io/tecweb/aulas/03-persistencia-de-dados/). Arquivos simples sofrem com corrupção, concorrência e desempenho; um **SGBD** resolve isso.

```sql
CREATE TABLE IF NOT EXISTS note (id INTEGER PRIMARY KEY, title TEXT, content TEXT NOT NULL);
INSERT INTO note (title, content) VALUES ('Pão doce', 'Receita...');   -- id é automático
SELECT id, title, content FROM note;
UPDATE note SET title = 'Novo' WHERE id = 2;     -- sem WHERE atualiza TODAS as linhas
DELETE FROM note WHERE id = 5;                    -- ids não são renumerados
```

- Python: `conn = sqlite3.connect('banco.db')`, `conn.execute(sql)` e **`conn.commit()`** depois de INSERT, UPDATE ou DELETE.
- CRUD = Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE).
- SQLite serve para desenvolvimento; em produção usa-se PostgreSQL.

### 4.4 Django

[Aula 04](https://barbaratieko.github.io/tecweb/aulas/04-django/)

**Comandos**

```bash
django-admin startproject getit .     # cria o projeto na pasta atual
python manage.py startapp notes       # cria um app
python manage.py makemigrations       # gera a migração a partir do models.py
python manage.py migrate              # aplica no banco
python manage.py createsuperuser      # usuário do /admin/
python manage.py runserver
```

> **Mudou o `models.py`? Rode `makemigrations` e depois `migrate`.** É o erro mais comum na prova (`no such table` / `no such column`).

**Projeto × app**: o projeto é o sistema inteiro (`projeto2/`); um app é uma parte com uma responsabilidade (`necessaire/`, `avaliacoes/`). **App novo precisa entrar em `INSTALLED_APPS`.**

**Model**

```python
class EmailMarketing(models.Model):
    nome = models.CharField(max_length=300)        # texto curto: max_length obrigatório
    email = models.EmailField()                    # valida formato de email
    ativo = models.BooleanField(default=True)
```

| Campo | Observações |
|---|---|
| `CharField(max_length=...)` | texto curto |
| `TextField()` | texto longo |
| `IntegerField()`, `FloatField()`, `DecimalField(max_digits, decimal_places)` | números |
| `BooleanField(default=...)` | verdadeiro/falso |
| `EmailField()`, `URLField()` | textos com validação |
| `DateTimeField(auto_now_add=True)` | data de criação automática |
| `ForeignKey(Outro, on_delete=models.CASCADE)` | relação N:1 |
| opções comuns | `null=True` (banco aceita NULL), `blank=True` (formulário aceita vazio), `unique=True`, `default=...` |

- O `id` é criado automaticamente. A tabela se chama `app_model` (ex.: `necessaire_itemnecessaire`).
- Adicionar um campo obrigatório a uma tabela com dados: o Django pede um `default` ou `null=True`.
- `__str__` define como o objeto aparece no admin. Registro no admin: `admin.site.register(Model)`.

**ORM (consultas)**

```python
Model.objects.all()
Model.objects.filter(ativo=True)                  # lista (QuerySet), pode ser vazia
Model.objects.filter(nome__icontains='bat')       # contém, sem diferenciar maiúsculas
Model.objects.get(id=3)                           # 1 objeto; erro DoesNotExist se não achar
                                                  # e MultipleObjectsReturned se achar mais de 1
Model.objects.filter(email=e).exists()            # True/False
Model.objects.filter(email=e).first()             # objeto ou None
Model.objects.create(nome='x', email='y')         # cria e salva
obj.campo = valor; obj.save()                     # atualiza
obj.delete()                                      # apaga
Model.objects.order_by('-criada_em')              # '-' = decrescente
```

**URLs**: `path('rota/<int:id>/', views.funcao, name='nome')`. Conversores: `<int:...>`, `<str:...>` (qualquer coisa exceto `/`), `<slug:...>`. O Django testa as rotas **na ordem** e usa a primeira que casar. O projeto junta as rotas dos apps com `include('app.urls')`.

**Templates (Projeto 1B)**: `render(request, 'notes/index.html', {'notes': notes})`, `{{ var }}`, `{% for %}...{% endfor %}`, `{% extends %}` / `{% block %}`, `{% load static %}`, `{% csrf_token %}` dentro de `<form method="post">`, `request.POST.get('titulo')`, `redirect('index')`.

### 4.5 Django REST Framework

[Aula 08](https://barbaratieko.github.io/tecweb/aulas/08-django-rest/). **Este é o núcleo da Questão 1.**

**Serializer**: converte objeto ↔ JSON.

```python
from rest_framework import serializers
from .models import EmailMarketing

class EmailMarketingSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailMarketing
        fields = ['id', 'nome', 'email', 'ativo']      # ou '__all__'
```

| Uso | Código |
|---|---|
| 1 objeto → JSON | `EmailMarketingSerializer(obj).data` |
| lista → JSON | `EmailMarketingSerializer(queryset, many=True).data` |
| JSON → objeto validado | `s = EmailMarketingSerializer(data=request.data)`, `if s.is_valid(): s.save()`, senão `s.errors` |

**View de API**

```python
from django.http import Http404
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET', 'POST'])                 # métodos aceitos; outros → 405 automático
def api_exemplo(request):
    if request.method == 'POST':
        dados = request.data               # JSON do corpo já como dicionário
        ...
        return Response(status=status.HTTP_201_CREATED)   # sem corpo
    # GET
    ...
    return Response(serializer.data)       # 200 por padrão
```

- `request.data`: corpo (JSON) do POST/PUT/PATCH.
- `request.GET.get('param')`: query string (`?status=tenho`).
- Parâmetros da URL chegam como argumentos da função: `def api_item(request, item_id)`.
- `Response(dados, status=...)`. Sem `dados`, o corpo fica vazio.
- 404: `try: obj = Model.objects.get(...)` / `except Model.DoesNotExist: raise Http404()`, ou `get_object_or_404(Model, campo=valor)` (`from django.shortcuts import get_object_or_404`).

### 4.6 JavaScript

[Aula 07](https://barbaratieko.github.io/tecweb/aulas/07-javascript/)

- `let` (escopo de bloco), `const` (não reatribui), evitar `var`.
- `===` compara valor **e** tipo; `==` converte os tipos antes.
- Template string: `` `${API}/api/emails/${email}/` ``.
- Arrow function: `(a, b) => a + b`.
- Arrays: `map` (transforma), `filter` (seleciona), `reduce` (acumula, com valor inicial).
- **Assíncrono**: `fetch`/`axios` retornam **Promise**. Use `.then(res => ...)`, `.catch(err => ...)` ou `async/await`.
  ```js
  // fetch
  fetch(url).then((res) => res.json()).then((dados) => console.log(dados))
  // axios (o que uso no projeto): o JSON já vem em res.data
  axios.get(url).then((res) => console.log(res.data))
  axios.post(url, { nome, email }).then((res) => console.log(res.status))
  ```
- O que vem depois do `.then` só roda **quando a resposta chega**. Código escrito abaixo do `axios.post(...)` roda antes da resposta.

### 4.7 React

Handouts: [Vite](https://barbaratieko.github.io/tecweb/aulas/10-react-vite/) · [Componentes](https://barbaratieko.github.io/tecweb/aulas/10-react/parte-01-componentes/) · [Recebendo dados](https://barbaratieko.github.io/tecweb/aulas/10-react/parte-02-recebendo-dados/) · [Estáticos](https://barbaratieko.github.io/tecweb/aulas/10-react/parte-03-carregando-estaticos/) · [Criação de notas](https://barbaratieko.github.io/tecweb/aulas/10-react/parte-04-criacao-notas/). **Este é o núcleo da Questão 2.**

- **SPA**: o `index.html` tem só `<div id="root">`; o React desenha tudo ali (`main.jsx` → `<App />`).
- **Componente** = função que retorna JSX. Cada um fica em `components/Nome/index.jsx` + `index.css`. Usa-se como tag: `<Nome />`.
- JSX: `className` em vez de `class`; JS dentro de `{}`; `<>...</>` (fragmento) para devolver vários elementos.
- **Props**: dados do pai para o filho. `<Note title="x" />` vira `props.title`; o conteúdo entre as tags vira `props.children`. Também dá para passar funções (ex.: `aoAlterar={atualizarContador}` no meu `App.jsx`).
- **Listas**: `lista.map((item) => <Item key={`item__${item.id}`} ... />)`. A `key` precisa ser única.
- **`useState`**: `const [valor, setValor] = useState(inicial)`. Chamar `setValor` re-renderiza o componente.
- **`useEffect`**: `useEffect(() => { carregar() }, [])`. Com `[]`, roda uma vez depois da primeira renderização. Sem ele, um GET no corpo do componente entra em **loop infinito** (o set re-renderiza, a re-renderização refaz o GET).
- **Formulário controlado**
  ```jsx
  const [nome, setNome] = useState('')
  <input value={nome} onChange={(event) => setNome(event.target.value)} />
  ```
  Como o `value` vem do estado, `setNome('')` limpa o campo.
- **Checkbox**: usa `checked` e `event.target.checked` (não `value`):
  ```jsx
  const [descadastrar, setDescadastrar] = useState(false)
  <input type="checkbox" checked={descadastrar}
         onChange={(event) => setDescadastrar(event.target.checked)} />
  ```
- **Envio**: `<form onSubmit={enviar}>` e, dentro de `enviar(event)`, chamar primeiro **`event.preventDefault()`** (senão a página recarrega).
- **Renderização condicional**
  ```jsx
  {mensagem && <p className="mensagem">{mensagem}</p>}       // mostra só se houver texto
  {lista.length === 0 ? <p>Vazio</p> : <ul>...</ul>}          // um ou outro
  ```
- Arquivos de `public/` são servidos na raiz (`/logo.png`). O CSS do componente é importado com `import './index.css'`.
- Rotas (meu projeto usa `react-router`): `<Route path="/produto/:id" element={<Produto />} />`, `useParams()`, `useNavigate()`.

### 4.8 Docker e PostgreSQL

[Aula 05](https://barbaratieko.github.io/tecweb/aulas/05-bd/)

- **Container**: ambiente isolado e reproduzível. **Imagem**: modelo do sistema com o programa instalado. **Volume**: pasta do host montada no container para os dados persistirem.
- `docker pull postgres`, `docker run --rm --name pg-docker -e POSTGRES_PASSWORD=... -d -p 5432:5432 -v <pasta>:/var/lib/postgresql/data postgres`, `docker ps`, `docker exec -it pg-docker bash`, `psql -h localhost -U postgres`, `docker kill pg-docker`.
- No Django: `psycopg2` e `ENGINE: 'django.db.backends.postgresql'` com NAME, USER, PASSWORD, HOST e PORT=5432. Banco novo: rodar `migrate` e `createsuperuser`.
- Container desligado → `OperationalError ... Connection refused`.

### 4.9 Deploy (Render)

[Aula 06](https://barbaratieko.github.io/tecweb/aulas/06-deploy/)

- `runserver` é só para desenvolvimento. Em produção, **Gunicorn** (servidor WSGI): `gunicorn projeto2.wsgi:application`.
- **WhiteNoise** serve os estáticos em produção: middleware logo após `SecurityMiddleware` e `STATIC_ROOT = BASE_DIR / 'staticfiles'`.
- **dj-database-url** lê a URL do Postgres do Render. Localmente, o meu `settings.py` cai no SQLite.
- Produção: `DEBUG=False` e `ALLOWED_HOSTS` com o domínio do Render.
- Start command: `python manage.py migrate && python manage.py collectstatic --noinput && gunicorn projeto2.wsgi:application`.
- `pip freeze > requirements.txt` para atualizar as dependências. Cada push na branch principal dispara um novo deploy.

---

## 5. Simulado resolvido no meu projeto

Enunciado do [simulado](https://barbaratieko.github.io/tecweb/simulado/24_1_tecweb_af_simulado.pdf): cadastro de emails para marketing.

> ⚠️ Esta seção é material de estudo. **Na prova, escreva o código do zero**: entender cada linha é o que vale na arguição.

```mermaid
sequenceDiagram
    participant U as Usuário (Inicio.jsx)
    participant R as React (axios)
    participant D as Django (DRF)
    participant B as Banco (SQLite)
    U->>R: preenche nome/email e clica em Cadastrar
    R->>D: POST /api/emails/ {nome, email}
    D->>B: email existe? então ativo=True, senão create
    D-->>R: 200 (já existia) ou 201 (criado), sem corpo
    R-->>U: console.log + limpa campos + setMensagem(...)
```

### Questão 1: backend

**Passo 0: criar o app** (ou colocar tudo num app existente, como `necessaire`; as duas formas funcionam)

```bash
cd "Projeto 2/backend"
python manage.py startapp emails
```

`projeto2/settings.py` → adicionar `'emails',` em `INSTALLED_APPS`.

`projeto2/urls.py` → adicionar `path('', include('emails.urls')),`.

**2.1 Model** (`emails/models.py`): só os 3 campos pedidos, **nenhum a mais**.

```python
from django.db import models


class EmailMarketing(models.Model):
    nome = models.CharField(max_length=300)
    email = models.EmailField()
    ativo = models.BooleanField(default=True)

    def __str__(self):
        return f'{self.nome} <{self.email}>'
```

```bash
python manage.py makemigrations
python manage.py migrate
git add . ; git commit -m "Modelo EmailMarketing criado" ; git push
```

**Serializer** (`emails/serializers.py`)

```python
from rest_framework import serializers

from .models import EmailMarketing


class EmailMarketingSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailMarketing
        fields = ['id', 'nome', 'email', 'ativo']
```

**2.2 + 2.3 + 2.5: POST e GET em `api/emails/`** (`emails/views.py`)

```python
from django.http import Http404
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import EmailMarketing
from .serializers import EmailMarketingSerializer


@api_view(['GET', 'POST'])
def api_emails(request):
    if request.method == 'POST':
        nome = request.data['nome']
        email = request.data['email']

        # 2.5: se o email já existe, não cria outro: reativa e devolve 200
        cadastro = EmailMarketing.objects.filter(email=email).first()
        if cadastro is not None:
            cadastro.ativo = True
            cadastro.save()
            return Response(status=status.HTTP_200_OK)

        # 2.2: email novo → cria e devolve 201 sem corpo
        EmailMarketing.objects.create(nome=nome, email=email)
        return Response(status=status.HTTP_201_CREATED)

    # 2.3: GET → só os ativos; lista vazia se não houver nenhum
    emails = EmailMarketing.objects.filter(ativo=True)
    serializer = EmailMarketingSerializer(emails, many=True)
    return Response(serializer.data)


# 2.4: POST em api/emails/<email>/ → descadastra
@api_view(['POST'])
def api_descadastrar(request, email):
    try:
        cadastro = EmailMarketing.objects.get(email=email)
    except EmailMarketing.DoesNotExist:
        raise Http404()

    cadastro.ativo = False
    cadastro.save()
    return Response(status=status.HTTP_200_OK)
```

> No simulado, os itens são commitados um por vez: primeiro o POST simples (só `create` + 201), depois o GET, depois o update e, por último, a validação (2.5) entra no POST.

**URLs** (`emails/urls.py`)

```python
from django.urls import path

from . import views

urlpatterns = [
    path('api/emails/', views.api_emails, name='emails'),
    path('api/emails/<str:email>/', views.api_descadastrar, name='descadastrar'),
]
```

**Testar**: abrir `http://localhost:8000/api/emails/` no navegador e usar o formulário do DRF com
`{"nome": "Lia", "email": "lia@teste.com"}`. POST repetido deve dar 200; GET lista só os ativos; POST em `/api/emails/lia@teste.com/` dá 200, e o email some do GET.

**Armadilhas**

- Esquecer o app em `INSTALLED_APPS` ou o `include` em `projeto2/urls.py`.
- Esquecer `makemigrations`/`migrate` → `no such table`.
- `Response(serializer.data, status=201)` quando o enunciado pede **"nada no corpo"** → o correto é `Response(status=...)`.
- Retornar a lista também no POST (o enunciado proíbe explicitamente).
- `objects.get(email=...)` sem `try/except` → erro 500 em vez de 404.
- Esquecer a barra final na rota (`api/emails/`): o POST para `/api/emails` sem barra falha.

### Questão 2: frontend

**3.1 a 3.4: formulário na página principal.** Crio um componente e coloco em [pages/Inicio/index.jsx](Projeto%202/frontend/necessaire-frontend/src/pages/Inicio/index.jsx).

`src/components/FormularioEmail/index.jsx`:

```jsx
import { useState } from 'react'
import axios from 'axios'
import { API } from '../../utilidades'
import './index.css'

export default function FormularioEmail() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [descadastrar, setDescadastrar] = useState(false)   // 3.4
    const [mensagem, setMensagem] = useState('')              // 3.3

    function limparCampos() {
        setNome('')
        setEmail('')
        setDescadastrar(false)
    }

    function enviar(event) {
        event.preventDefault()

        if (descadastrar) {
            // 3.4: checkbox marcado → POST em api/emails/<email>/
            axios
                .post(`${API}/api/emails/${encodeURIComponent(email)}/`)
                .then(() => {
                    limparCampos()
                    setMensagem('Pronto! Você não vai mais receber emails promocionais.')
                })
                .catch((error) => console.log(error))
            return
        }

        // 3.2: POST em api/emails/ com nome e email
        const data = { nome: nome, email: email }
        axios
            .post(`${API}/api/emails/`, data)
            .then(() => {
                console.log('Email cadastrado com sucesso')
                limparCampos()
                setMensagem('Email cadastrado com sucesso!')       // 3.3
            })
            .catch((error) => console.log(error))
    }

    return (
        <section className='form-email'>
            <h2>Receba novidades por email</h2>
            <form onSubmit={enviar}>
                <label htmlFor='nome'>Nome</label>
                <input
                    id='nome'
                    type='text'
                    placeholder='Digite seu nome'
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                />

                <label htmlFor='email'>Email</label>
                <input
                    id='email'
                    type='text'
                    placeholder='Digite seu email'
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                />

                <h3>Atualizar cadastro?</h3>
                <label className='form-email-checkbox'>
                    <input
                        type='checkbox'
                        checked={descadastrar}
                        onChange={(event) => setDescadastrar(event.target.checked)}
                    />
                    Descadastrar
                </label>

                <button type='submit'>Cadastrar</button>
            </form>

            {mensagem && <p className='form-email-mensagem'>{mensagem}</p>}
        </section>
    )
}
```

`src/components/FormularioEmail/index.css`:

```css
.form-email { max-width: 480px; margin: 2rem auto; display: flex; flex-direction: column; gap: .5rem; }
.form-email form { display: flex; flex-direction: column; gap: .5rem; }
.form-email input[type='text'] { padding: .5rem .75rem; border: 1px solid #ddd; border-radius: 6px; }
.form-email button { align-self: flex-start; padding: .5rem 1rem; border: 0; border-radius: 6px;
                     background: #C2185B; color: #fff; cursor: pointer; }
.form-email-checkbox { display: flex; align-items: center; gap: .5rem; }
.form-email-mensagem { padding: .75rem 1rem; border-radius: 6px; background: #d1e7dd; color: #0f5132; }
```

Em `pages/Inicio/index.jsx`: `import FormularioEmail from '../../components/FormularioEmail'` e `<FormularioEmail />` dentro do fragmento `<>...</>`, **sem remover nada** do que já existe.

**Armadilhas**

- Esquecer `event.preventDefault()`: a página recarrega e nada é enviado.
- Usar `value` no checkbox em vez de `checked` / `event.target.checked`.
- Limpar os campos **fora** do `.then` (roda antes da resposta chegar).
- Backend desligado ou rota errada → erro de rede/CORS no console (F12 → Console e Network).
- `class=` em vez de `className=` e `for=` em vez de `htmlFor=` no JSX.

---

## 6. Exercícios extras para treinar

A prova real pode trocar o tema (outro model, outros campos). Treinar variações em cima do Projeto 2.

**Primeiro de tudo:** refazer o simulado inteiro **do zero, sem olhar** este guia nem o código de 30/11 (numa branch descartável: `git switch -c treino`), cronometrando. Depois, comparar com a tabela da [seção 8](#8-o-que-eu-errei-no-simulado).

**Simulados completos novos** (mesmo formato da prova, com dicas escondidas): [simulados-extras.md](simulados-extras.md).

**Backend**

1. Model `Cupom` com `codigo` (CharField, `unique=True`), `desconto` (IntegerField) e `ativo` (BooleanField, default True). `GET/POST api/cupons/`.
2. `DELETE api/cupons/<int:id>/` → 204; 404 se não existir.
3. `PATCH api/necessaire/<id>/` que só aceita `status` em `tenho`/`quero`/`acabou`; senão devolve 400 com `{"erro": "..."}`.
4. `GET api/emails/?busca=lia` usando `request.GET.get` + `filter(nome__icontains=...)`.
5. `GET api/necessaire/resumo/` devolvendo `{"tenho": 3, "quero": 5, "acabou": 1}` (usar `.filter(...).count()`).
6. Validar com o serializer: `serializer.is_valid()` → 400 com `serializer.errors` (ver [avaliacoes/views.py](Projeto%202/backend/avaliacoes/views.py)).

**Frontend**

1. Listar os emails ativos na página inicial com `useEffect` + `axios.get` + `map` com `key`.
2. Botão "remover" em cada item que faz DELETE e recarrega a lista.
3. Mostrar mensagem de **erro** (em vermelho) no `.catch`, por exemplo quando o backend responde 404.
4. Esconder a mensagem de sucesso quando o usuário voltar a digitar (`setMensagem('')` no `onChange`).
5. Trocar o texto do botão para "Atualizar" quando o checkbox estiver marcado (`{descadastrar ? 'Atualizar' : 'Cadastrar'}`).

---

## 7. Perguntas para a arguição oral

Saber responder com as próprias palavras:

- Qual a diferença entre `makemigrations` e `migrate`? O que fica na pasta `migrations/`?
- Para que serve um serializer? E o `many=True`?
- O que o `@api_view(['GET', 'POST'])` faz se chegar um DELETE?
- Por que 201 e não 200 ao criar? Por que 404 no descadastro?
- Qual a diferença entre `get()` e `filter()`? O que acontece se o `get()` não encontra nada?
- Por que o React precisa de `useState` em vez de uma variável comum?
- Por que o GET da lista fica dentro de `useEffect(..., [])`?
- O que é CORS e por que foi preciso configurar no Django?
- O que é um formulário controlado? Como os campos são limpos?
- Por que `event.preventDefault()`?
- Qual a diferença entre o Get-it em Python puro e o Django? O que o framework faz por você?
- Por que não usar `runserver` em produção? O que são Gunicorn e WhiteNoise?
- Qual a diferença entre `null=True`, `blank=True` e `default=...`?
- De onde vem o `id` se eu não escrevi ele no model? Por que ele precisa estar no `fields` do serializer?
- Por que o `DoesNotExist` não funciona dentro de um `if`? Como verificar se um registro existe sem `try/except`?
- No React, qual a diferença entre `<str:email>` no `urls.py` e `${email}` na URL do axios?
- Por que o checkbox usa `checked` e `event.target.checked`, e não `value`?
- Por que o `console.log` e a limpeza dos campos ficam **dentro** do `.then`? O que acontece se ficarem fora?
- Como funciona `{mensagem && <p>...</p>}`? Por que uma string vazia esconde o elemento?
- O que significa `Network Error` no axios? E um 404?

---

## 8. O que eu errei no simulado

Erros reais que cometi resolvendo o simulado em 30/11. São os primeiros lugares para olhar quando algo não funcionar na prova.

**Backend**

| Errei | O que acontece | Certo |
|---|---|---|
| `BooleanField(null=True)` ou `blank=True` para "valor padrão True" | não define valor nenhum: `null` libera NULL no banco, `blank` libera vazio na validação | `BooleanField(default=True)` |
| `Response(objeto.data, ...)` | `AttributeError`: objeto do model não tem `.data` (quem tem é o serializer) | sem corpo: `Response(status=status.HTTP_201_CREATED)` |
| Rota `necessaire/emails/` achando que o começo era o nome do app | 404: a URL final é prefixo do `include` + texto do `path` | `path('api/emails/', ...)`, com `api/` literal |
| `Serializer(lista)` sem `many=True` | erro ao serializar mais de um objeto | `Serializer(lista, many=True)` |
| `fields` sem `'id'` | o JSON sai sem `id` (o enunciado pedia) | `fields = ['id', 'nome', 'email', 'ativo']` |
| `status.HTTP_200` | `AttributeError` | `status.HTTP_200_OK` (padrão: `HTTP_<número>_<NOME>`) |
| `obj.email = False` em vez de `obj.ativo = False` | apaga o email da pessoa e não descadastra | ler com calma **qual campo** o enunciado manda mudar |
| `if Model.objects.get(...).DoesNotExist:` | não existe: lança exceção (500); existe: `if` é sempre verdadeiro e duplica | `filter(...).exists()` / `.first()`, ou `try/except Model.DoesNotExist` |
| Filtrar ativos com `for` + `if` em Python | funciona, mas traz tudo do banco | `Model.objects.filter(ativo=True)` |
| `filter(...).exists()` e depois `get(...)` com a mesma condição | funciona, mas faz duas consultas | uma só: `obj = filter(...).first()` e `if obj is not None:` |

**Frontend**

| Errei | O que acontece | Certo |
|---|---|---|
| Copiei o bloco da busca com `value={busca}` / `setBusca` | os campos novos ficam ligados à busca do Projeto 2 (e quebram ela) | um `useState` **próprio** para cada campo |
| `onSubmit={enviarBusca}` no formulário novo | o botão navega para a página de produtos | função própria, ex.: `enviarCadastro` |
| `useSate` | `ReferenceError`, tela em branco | `useState` |
| `event.preventDefault` sem `()` | a função não é chamada e a página recarrega | `event.preventDefault()` |
| Esqueci `import axios from 'axios'` | `axios is not defined` ao clicar | importar em **cada** arquivo que usa |
| URL `'api/emails/'` sem `${API}` | vai para o Vite (5173), não para o Django | `` `${API}/api/emails/` `` com `import { API } from '../../utilidades'` |
| `` `${API}/emails/` `` (sem `/api`) | 404 | comparar a URL do erro com o `urls.py` |
| `axios.post(url, { params: {...} })` | `params` vira query string; o Django lê `request.data` (corpo) | `axios.post(url, { nome: nome, email: email })` |
| `.then((res) => setItens(res.data))` | `setItens` não existe ali, e a resposta não tem corpo | no `.then`: `console.log`, limpar campos, `setMensagem` |
| `console.log` fora do `.then` | aparece antes da resposta, mesmo se der erro | tudo o que é "depois de terminar" vai dentro do `.then` |
| `<h2>{mensagem}</h2>` sempre na tela | o `h2` vazio ocupa espaço; o enunciado sugere renderização condicional | `{mensagem && <h2>{mensagem}</h2>}` |
| Checkbox com `value={x}` e `event.target.value` | `value` de checkbox é sempre `"on"` | `checked={x}` e `event.target.checked` |
| Texto "Receber mensagens" no checkbox | invertido: no enunciado, **marcado = descadastrar** | "Descadastrar" / "Parar de receber..." |
| `` `${API}/api/emails/<str:email>/` `` | `<str:...>` é sintaxe do Django; vai literal na URL e dá 404 | `` `${API}/api/emails/${email}/` `` |
| `<h3>` como rótulo, separado do input | num `form` com `display: flex` eles ficam afastados | `<label>` envolvendo o input e o texto |

---

## 9. Debug rápido: sintoma → causa

| Sintoma | Primeiro suspeito |
|---|---|
| Tela do React em branco | erro de JS: abrir F12 → Console e ler a mensagem vermelha (nome errado, import faltando) |
| A página recarrega ao enviar o formulário | `event.preventDefault()` faltando ou sem `()` |
| `AxiosError: Network Error` | backend **não está rodando** (`runserver`), ou a URL não tem `${API}` |
| Erro de CORS no console | `corsheaders` faltando no `settings.py` (no meu projeto já está configurado) |
| `404 (Not Found)` | ler a URL do erro e comparar com o `path(...)`: falta `/api`, barra final, ou `<str:x>` literal |
| `405 Method Not Allowed` | o método não está no `@api_view([...])` |
| `500` / página amarela do Django | exceção no Python: ler o traceback no terminal do `runserver` |
| `no such table` / `no such column` | faltou `makemigrations` + `migrate` |
| `MultipleObjectsReturned` | `get()` achou registros duplicados (ex.: testes antes do 2.5); usar `filter().first()` ou limpar o banco |
| `Uncaught (in promise) AxiosError` | requisição falhou e não tem `.catch` (adicionar um `.catch` resolve o aviso) |
| Imports com linha amarela / sem autocomplete | VS Code com o interpretador errado (ver checklist) |
| Campo não limpa depois do envio | o input não está controlado (`value={estado}` / `checked={estado}`) ou o `set...('')` está fora do `.then` |

---

## 10. Links úteis

- Site da disciplina: <https://barbaratieko.github.io/tecweb/>
- Simulado AF: <https://barbaratieko.github.io/tecweb/simulado/24_1_tecweb_af_simulado.pdf>
- Simulado AI: <https://barbaratieko.github.io/tecweb/simulado/251_tecweb_ai_disponibilizar.pdf>
- Django: [model fields](https://docs.djangoproject.com/en/stable/ref/models/fields/) · [queries](https://docs.djangoproject.com/en/stable/topics/db/queries/) · [URLs](https://docs.djangoproject.com/en/stable/topics/http/urls/)
- DRF: [function based views](https://www.django-rest-framework.org/api-guide/views/#function-based-views) · [serializers](https://www.django-rest-framework.org/api-guide/serializers/) · [status codes](https://www.django-rest-framework.org/api-guide/status-codes/)
- React: [useState](https://react.dev/reference/react/useState) · [useEffect](https://react.dev/reference/react/useEffect) · [renderização condicional](https://react.dev/learn/conditional-rendering) · [input/checkbox](https://react.dev/reference/react-dom/components/input)
- axios: <https://axios-http.com/docs/intro>
- MDN, códigos HTTP: <https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status>
