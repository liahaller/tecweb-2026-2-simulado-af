from rest_framework import serializers

from .models import ItemNecessaire


class ItemNecessaireSerializer(serializers.ModelSerializer):
    class Meta:
        model = ItemNecessaire
        fields = [
            'id', 'produto_id', 'nome', 'marca', 'tipo', 'imagem',
            'status', 'cor_nome', 'cor_hex', 'nota', 'comentario',
        ]
