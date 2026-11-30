Tela 2: Resultados

GET /produtos/: busca produtos na Makeup API (filtros opcionais: tipo, marca, selo, preço, nome)
Tela 3: Detalhe do produto

GET /produtos/<id>/: detalhes de um produto
GET /necessaire/?produto_id=<id>: verifica se o produto já está na necessaire
GET /produtos/<id>/avaliacoes/: lista as avaliações que outros usuários fizeram do produto
POST /produtos/<id>/avaliacoes/: cria uma avaliação (autor, nota de 1 a 5, comentário opcional)
Tela 4: Modal adicionar

POST /necessaire/: adiciona um produto à necessaire
Tela 5: Minha necessaire

GET /necessaire/?status=<status>: lista os itens da aba selecionada
DELETE /necessaire/<id>/: remove um item
Tela 6: Modal editar

GET /necessaire/<id>/: carrega os dados do item
PATCH /necessaire/<id>/: atualiza status, cor, nota ou comentário
DELETE /necessaire/<id>/: remove um item

Links

Backend em produção: (adicionar o link do Render)
Frontend em produção: (adicionar o link do frontend)
