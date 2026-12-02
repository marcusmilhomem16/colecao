import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Album


@csrf_exempt
def api_albuns(request):
    if request.method == "POST":
        try:
            dados = json.loads(request.body)
            titulo = dados["titulo"]
            artista = dados["artista"]
            ano = int(dados["ano"])
            avaliacao = float(dados["avaliacao"])
        except (ValueError, KeyError, TypeError):
            return JsonResponse({"erro": "Preencha todos os campos corretamente."}, status=400)

        if not str(titulo).strip() or not str(artista).strip():
            return JsonResponse({"erro": "Preencha o título e o artista."}, status=400)
        if avaliacao < 0 or avaliacao > 10:
            return JsonResponse({"erro": "A avaliação deve ficar entre 0 e 10."}, status=400)
        if ano < 1900 or ano > 2026:
            return JsonResponse({"erro": "O ano deve ficar entre 1900 e 2026."}, status=400)

        album = Album.objects.create(titulo=titulo, artista=artista, ano=ano, avaliacao=avaliacao)
        return JsonResponse({"id": album.id}, status=201)

    albuns = list(Album.objects.values())
    return JsonResponse(albuns, safe=False)


def resumo_albuns(request):
    albuns = Album.objects.order_by("id")
    total = len(albuns)

    if total == 0:
        return JsonResponse({"total": 0, "media_avaliacao": 0, "melhor": None})

    soma = 0
    melhor = albuns[0]
    for album in albuns:
        soma = soma + album.avaliacao
        if album.avaliacao > melhor.avaliacao:
            melhor = album

    media = round(soma / total, 2)
    return JsonResponse({"total": total, "media_avaliacao": media, "melhor": melhor.titulo})
