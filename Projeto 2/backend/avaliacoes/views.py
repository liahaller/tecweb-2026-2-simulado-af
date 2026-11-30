from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Avaliacao
from .serializers import AvaliacaoSerializer


@api_view(['GET', 'POST'])
def api_avaliacoes(request, produto_id):
    if request.method == 'POST':
        serializer = AvaliacaoSerializer(data=request.data)
        # Valida autor obrigatório e nota de 1 a 5; se falhar devolve 400 com os erros
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        serializer.save(produto_id=produto_id)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    # GET: avaliações do produto, das mais novas para as mais antigas
    avaliacoes = Avaliacao.objects.filter(produto_id=produto_id).order_by('-criada_em')
    serialized_avaliacoes = AvaliacaoSerializer(avaliacoes, many=True)
    return Response(serialized_avaliacoes.data)
