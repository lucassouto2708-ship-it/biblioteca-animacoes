"""Uso único/manual: adiciona o campo "post" (autor, texto) aos cards que ainda não têm."""
import json, re, sys
sys.path.insert(0, "scripts")
from adicionar_card import buscar_post, post_resumo

ARQ = "data/itens.json"
itens = json.load(open(ARQ, encoding="utf-8"))
for i in itens:
    m = re.search(r"status/(\d+)", i.get("tweet", ""))
    if not m or i.get("post"):
        continue
    try:
        i["post"] = post_resumo(buscar_post(m.group(1)))
        print("ok", i["id"])
    except Exception as e:
        print("falhou", i["id"], e)
json.dump(itens, open(ARQ, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
