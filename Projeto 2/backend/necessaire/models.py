from django.db import models


class ItemNecessaire(models.Model):
    # Dados do produto copiados da Makeup API no momento em que é salvo,
    # para a tela 5 não depender da API externa estar no ar.
    produto_id = models.IntegerField()
    nome = models.CharField(max_length=200)
    marca = models.CharField(max_length=100, blank=True)
    tipo = models.CharField(max_length=50, blank=True)
    imagem = models.CharField(max_length=500, blank=True)

    # tenho, quero ou acabou
    status = models.CharField(max_length=10)
    cor_nome = models.CharField(max_length=100, blank=True)
    cor_hex = models.CharField(max_length=20, blank=True)
    nota = models.IntegerField(null=True, blank=True)
    comentario = models.TextField(blank=True)

    def __str__(self):
        return f'{self.nome} ({self.status})'
    

class EmailMarketing(models.Model):
    nome = models.CharField(max_length=300)
    email = models.EmailField()
    ativo = models.BooleanField(default=True)
