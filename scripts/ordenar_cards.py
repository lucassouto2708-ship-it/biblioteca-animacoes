"""Aplica uma issue "ordenar cards": reordena data/itens.json e marca os fixados."""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
from adicionar_card import ARQ, campos, sair  # noqa: E402


def ids(texto):
    return [x for x in re.split(r"[\s,]+", texto or "") if x and x != "_No response_"]


def main():
    f = campos(os.environ.get("ISSUE_BODY", ""))
    ordem, fixados = ids(f.get("ordem")), set(ids(f.get("fixados")))
    itens = json.load(open(ARQ, encoding="utf-8"))
    if not ordem:
        sair("❌ A lista de ordem veio vazia.")

    pos = {cid: k for k, cid in enumerate(ordem)}
    # cards que não estavam na lista (ex.: criados enquanto você ordenava) vão para o fim, na ordem atual
    itens.sort(key=lambda i: pos.get(i["id"], len(ordem)))
    for i in itens:
        if i["id"] in fixados:
            i["fixado"] = True
        else:
            i.pop("fixado", None)

    with open(ARQ, "w", encoding="utf-8") as out:
        json.dump(itens, out, ensure_ascii=False, indent=1)
    desconhecidos = [x for x in ordem if x not in {i["id"] for i in itens}]
    aviso = f"\n\n⚠️ IDs ignorados (não existem mais): {', '.join(desconhecidos)}" if desconhecidos else ""
    sair(f"↕️ Ordem salva. {len(fixados)} card(s) fixado(s).{aviso}\n\nAparece no site em 1 a 2 minutos.", 0)


if __name__ == "__main__":
    main()
