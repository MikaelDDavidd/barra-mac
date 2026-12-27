# Sites do Barra Mac

Um site por app, estático e sem build: `pulso/`, `gaveta/` e `bau/`.

- `base.css` é o comum. Depois de editar: `for s in pulso gaveta bau; do cp base.css $s/; done`.
- Prévia: `python3 -m http.server 4190 --bind 127.0.0.1` nesta pasta, e abrir `/pulso/`, `/gaveta/` ou `/bau/`.
- Publicar: `~/.claude/skills/landing-app/scripts/publicar.sh <pulso|gaveta|bau> site/<pasta>` na raiz do repositório.
