"""Cria um card novo em data/itens.json a partir de uma issue "+ novo card".

Lê o corpo da issue (variável ISSUE_BODY), busca o post no X pelo endpoint público
de embed e grava o card com o vídeo, o link da fonte e prompt_pendente = true.
Escreve em resultado.txt uma mensagem curta para o comentário na issue.
"""
import json
import os
import re
import sys
import urllib.request

ARQ = "data/itens.json"
CATEGORIAS = {"componentes", "efeitos", "repos-skills", "colecoes"}


def campos(corpo):
    """O formulário do GitHub vira '### Rótulo' seguido do valor."""
    out = {}
    for bloco in re.split(r"^### ", corpo, flags=re.M)[1:]:
        rotulo, _, valor = bloco.partition("\n")
        valor = valor.strip()
        out[rotulo.strip().lower()] = "" if valor == "_No response_" else valor
    return out


def buscar_post(tid):
    req = urllib.request.Request(
        f"https://cdn.syndication.twimg.com/tweet-result?id={tid}&token=a",
        headers={"User-Agent": "Mozilla/5.0"},
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


def video_de(post):
    for t in (post, post.get("quoted_tweet") or {}):
        for m in t.get("mediaDetails", []):
            vs = [v for v in m.get("video_info", {}).get("variants", []) if v.get("content_type") == "video/mp4"]
            if vs:
                vs.sort(key=lambda v: v.get("bitrate", 0))
                bons = [v for v in vs if v.get("bitrate", 0) <= 1_500_000] or vs[:1]
                return bons[-1]["url"]
    return None


def fonte_de(post):
    for u in post.get("entities", {}).get("urls", []):
        url = u.get("expanded_url", "")
        if url and not re.search(r"(x|twitter)\.com/", url):
            return url
    return None


def post_resumo(post):
    """Dados para desenhar o tweet no card quando não há vídeo."""
    u = post.get("user", {})
    texto = re.sub(r"\s*https://t\.co/\S+$", "", post.get("text", "")).strip()
    return {
        "nome": u.get("name", ""),
        "usuario": u.get("screen_name", ""),
        "avatar": u.get("profile_image_url_https", ""),
        "texto": texto,
        "data": post.get("created_at", "")[:10],
    }


def sair(msg, codigo=1):
    open("resultado.txt", "w", encoding="utf-8").write(msg)
    print(msg)
    sys.exit(codigo)


def main():
    f = campos(os.environ.get("ISSUE_BODY", ""))
    link = f.get("link do post no x", "")
    m = re.search(r"(?:x|twitter)\.com/([^/]+)/status/(\d+)", link)
    if not m:
        sair("❌ Não achei um link de post do X válido. Use algo como https://x.com/usuario/status/123.")
    usuario, tid = m.groups()

    itens = json.load(open(ARQ, encoding="utf-8"))
    tweet = f"https://x.com/{usuario}/status/{tid}"
    if any(tid in i.get("tweet", "") for i in itens):
        sair("⚠️ Esse post já está na biblioteca. Nada foi alterado.", 0)

    try:
        post = buscar_post(tid)
    except Exception as e:  # post apagado, privado ou X fora do ar
        sair(f"❌ Não consegui ler o post no X ({e}). Ele é público?")

    texto = re.sub(r"https?://\S+", "", post.get("text", "")).strip()
    titulo = f.get("título do card (opcional)") or (texto.split("\n")[0][:70] or f"Post de @{usuario}")
    categoria = f.get("categoria", "componentes")
    if categoria not in CATEGORIAS:
        categoria = "componentes"
    tags = [t.strip().lower() for t in f.get("tags (opcional)", "").replace(";", ",").split(",") if t.strip()]

    card = {
        "id": f"x-{tid}",
        "titulo": titulo,
        "categoria": categoria,
        "tags": tags or ["novo"],
        "fonte": fonte_de(post),
        "tweet": tweet,
        "prompt_pendente": True,
        "post": post_resumo(post),
    }
    video = video_de(post)
    if video:
        card["video"] = video

    itens.insert(0, card)
    with open(ARQ, "w", encoding="utf-8") as out:
        json.dump(itens, out, ensure_ascii=False, indent=1)

    sair(
        f"✅ Card criado: **{titulo}**\n\n"
        f"- categoria: `{categoria}`\n"
        f"- vídeo: {'sim' if video else 'não encontrado (o card mostra a letra inicial)'}\n"
        f"- fonte: {card['fonte'] or 'sem link externo'}\n"
        f"- prompt: pendente\n\n"
        "Aparece no site em 1 a 2 minutos.",
        0,
    )


if __name__ == "__main__":
    main()
