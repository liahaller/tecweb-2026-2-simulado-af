from django.http import Http404
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import ItemNecessaire, EmailMarketing
from .serializers import ItemNecessaireSerializer, EmailMarketingSerializer


@api_view(['GET', 'POST'])
def api_necessaire(request):
    if request.method == 'POST':
        dados = request.data
        item = ItemNecessaire.objects.create(
            produto_id=dados['produto_id'],
            nome=dados['nome'],
            # "or ''" porque o frontend pode mandar null nesses campos
            marca=dados.get('marca') or '',
            tipo=dados.get('tipo') or '',
            imagem=dados.get('imagem') or '',
            status=dados['status'],
            cor_nome=dados.get('cor_nome') or '',
            cor_hex=dados.get('cor_hex') or '',
            nota=dados.get('nota'),
            comentario=dados.get('comentario') or '',
        )
        serialized_item = ItemNecessaireSerializer(item)
        return Response(serialized_item.data, status=status.HTTP_201_CREATED)

    # GET: filtros opcionais ?status=tenho e ?produto_id=123
    itens = ItemNecessaire.objects.all()
    filtro_status = request.GET.get('status')
    if filtro_status:
        itens = itens.filter(status=filtro_status)
    produto_id = request.GET.get('produto_id')
    if produto_id:
        itens = itens.filter(produto_id=produto_id)

    serialized_itens = ItemNecessaireSerializer(itens, many=True)
    return Response(serialized_itens.data)


@api_view(['GET', 'PATCH', 'DELETE'])
def api_item(request, item_id):
    try:
        item = ItemNecessaire.objects.get(id=item_id)
    except ItemNecessaire.DoesNotExist:
        raise Http404()

    if request.method == 'PATCH':
        # PATCH: só troca os campos que vieram na requisição
        dados = request.data
        item.status = dados.get('status', item.status)
        item.cor_nome = dados.get('cor_nome', item.cor_nome) or ''
        item.cor_hex = dados.get('cor_hex', item.cor_hex) or ''
        item.nota = dados.get('nota', item.nota)
        item.comentario = dados.get('comentario', item.comentario) or ''
        item.save()

    if request.method == 'DELETE':
        item.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    serialized_item = ItemNecessaireSerializer(item)
    return Response(serialized_item.data)


@api_view(['POST', 'GET'])
def api_email(request):
    if request.method == 'POST':
        dados = request.data
        filtro_email = EmailMarketing.objects.filter(email=dados['email'])
        if filtro_email.exists():
            email_marketing = EmailMarketing.objects.get(email=dados['email'])
            email_marketing.ativo = True
            email_marketing.save()
            return Response(status=status.HTTP_200_OK)
        else:
            EmailMarketing.objects.create(
                    nome=dados['nome'],
                    email=dados['email'],
                )
            return Response(status=status.HTTP_201_CREATED)
    if request.method == 'GET':
        campos_ativos = []
        emails = EmailMarketing.objects.all()
        for email in emails:
            if email.ativo:
                campos_ativos.append(email)
        serialized_emails = EmailMarketingSerializer(campos_ativos, many=True)
        return Response(serialized_emails.data)


@api_view(['POST'])
def api_promocional(request, email):
    try:
        email_marketing = EmailMarketing.objects.get(email=email)
    except EmailMarketing.DoesNotExist:
        raise Http404()

    if request.method == 'POST':
        email_marketing.ativo = False
        email_marketing.save()
        return Response(status=status.HTTP_200_OK)

    
