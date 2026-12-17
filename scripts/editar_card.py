"""Aplica uma issue "editar card" em data/itens.json (salvar campos ou excluir o card)."""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from adicionar_card import ARQ, CATEGORIAS, campos, sair  # noqa: E402


def main():
    f = campos(os.environ.get("ISSUE_BODY", ""))
    cid = f.get("id do card", "").strip()
    itens = json.load(open(ARQ, encoding="utf-8"))
    card = next((i for i in itens if i["id"] == cid), None)
    if not card:
        sair(f"❌ Não achei o card `{cid}`.")

    if f.get("ação", "salvar").strip().lower() == "excluir":
        itens.remove(card)
        msg = f"🗑️ Card **{card['titulo']}** excluído."
    else:
        if f.get("título"):
            card["titulo"] = f["título"].strip()
        cat = f.get("categoria", "").strip()
        if cat in CATEGORIAS:
            card["categoria"] = cat
        tags = [t.strip().lower() for t in f.get("tags", "").replace(";", ",").split(",") if t.strip()]
        if tags:
            card["tags"] = tags
        card["fonte"] = f.get("link da fonte", "").strip() or None
        prompt = f.get("prompt", "").strip()
        if prompt:
            card["prompt"] = prompt
            card.pop("prompt_pendente", None)
        msg = f"✏️ Card **{card['titulo']}** atualizado."

    with open(ARQ, "w", encoding="utf-8") as out:
        json.dump(itens, out, ensure_ascii=False, indent=1)
    sair(msg + "\n\nAparece no site em 1 a 2 minutos.", 0)


if __name__ == "__main__":
    main()
