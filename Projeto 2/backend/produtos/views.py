import requests
from django.http import Http404
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

MAKEUP_API = 'http://makeup-api.herokuapp.com/api/v1'

# Selos que o frontend mostra -> tag usada pela Makeup API
SELOS = {
    'vegano': 'Vegan',
    'cruelty free': 'cruelty free',
    'organico': 'Organic',
    'orgânico': 'Organic',
    'sem gluten': 'Gluten Free',
    'sem glúten': 'Gluten Free',
}

ERRO_API = {'erro': 'A Makeup API não respondeu.'}


def converte_preco(preco):
    # A Makeup API manda o preço como texto e "0.0" quando não tem preço
    if not preco or float(preco) == 0:
        return None
    return float(preco)


def converte_imagem(imagem):
    # A imagem vem como "//s3.amazonaws.com/...", sem o https:
    if not imagem:
        return ''
    return 'https:' + imagem


def converte_produto(produto):
    cores = []
    for cor in produto['product_colors']:
        # Algumas cores vêm sem nome (null) na Makeup API
        cores.append({'nome': cor['colour_name'] or '', 'hex': cor['hex_value']})

    return {
        'id': produto['id'],
        'nome': produto['name'],
        # Alguns produtos vêm sem marca (null) na Makeup API
        'marca': produto['brand'] or '',
        'tipo': produto['product_type'],
        'preco': converte_preco(produto['price']),
        'cores': cores,
        'imagem': converte_imagem(produto['api_featured_image']),
    }


@api_view(['GET'])
def api_produtos(request):
    # Filtros que a própria Makeup API sabe fazer
    params = {}
    tipo = request.GET.get('tipo')
    if tipo:
        params['product_type'] = tipo
    marca = request.GET.get('marca')
    if marca:
        params['brand'] = marca
    selo = request.GET.get('selo')
    if selo:
        params['product_tags'] = SELOS.get(selo.lower(), selo)

    try:
        resposta = requests.get(f'{MAKEUP_API}/products.json', params=params, timeout=30)
    except requests.exceptions.RequestException:
        return Response(ERRO_API, status=status.HTTP_502_BAD_GATEWAY)
    if resposta.status_code != 200:
        return Response(ERRO_API, status=status.HTTP_502_BAD_GATEWAY)

    # Filtros que a Makeup API não tem: feitos aqui no backend
    nome = request.GET.get('nome')
    preco_max = request.GET.get('preco_max')

    produtos = []
    for produto in resposta.json():
        dados = converte_produto(produto)
        if nome and nome.lower() not in dados['nome'].lower():
            continue
        if preco_max and (dados['preco'] is None or dados['preco'] > float(preco_max)):
            continue
        produtos.append(dados)

    return Response(produtos)


@api_view(['GET'])
def api_produto(request, produto_id):
    try:
        resposta = requests.get(f'{MAKEUP_API}/products/{produto_id}.json', timeout=30)
    except requests.exceptions.RequestException:
        return Response(ERRO_API, status=status.HTTP_502_BAD_GATEWAY)
    if resposta.status_code == 404:
        raise Http404()
    if resposta.status_code != 200:
        return Response(ERRO_API, status=status.HTTP_502_BAD_GATEWAY)

    produto = resposta.json()
    # Detalhe (tela 3): os mesmos campos da lista e mais algumas informações
    dados = converte_produto(produto)
    dados['categoria'] = produto['category']
    dados['descricao'] = produto['description']
    dados['link'] = produto['product_link']
    dados['selos'] = produto['tag_list']
    return Response(dados)
