from django.db import models


class Avaliacao(models.Model):
    # id do produto na Makeup API (a avaliação é do produto, não de um item da necessaire)
    produto_id = models.IntegerField()
    autor = models.CharField(max_length=100)
    # de 1 a 5 estrelas
    nota = models.IntegerField()
    comentario = models.TextField(blank=True)
    criada_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.autor}: {self.nota} estrelas (produto {self.produto_id})'
