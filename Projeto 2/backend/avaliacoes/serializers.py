from rest_framework import serializers

from .models import Avaliacao


class AvaliacaoSerializer(serializers.ModelSerializer):
    nota = serializers.IntegerField(min_value=1, max_value=5)

    class Meta:
        model = Avaliacao
        fields = ['id', 'produto_id', 'autor', 'nota', 'comentario', 'criada_em']
        # produto_id vem da URL e criada_em é preenchida pelo banco
        read_only_fields = ['produto_id', 'criada_em']
