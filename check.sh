#!/bin/bash

# Datas (formato YYYY-MM-DD ou expressões como "30 days ago")
SINCE="2025-04-21"
UNTIL="2025-05-01"

# Nome do autor atual
AUTHOR="$(git config user.name)"

# Lista os commits do autor no intervalo de datas
git status
git log --author="$AUTHOR" --since="$SINCE" --until="$UNTIL" --oneline --pretty=format:"%h %ad %s" --date=short
COMMITS=$(git log --author="$AUTHOR" --since="$SINCE" --until="$UNTIL" --pretty=format:"%H")
read -p "Pressione ENTER para continuar..."

# Itera sobre os commits
for COMMIT in $COMMITS; do
    echo ""
    echo "Commit: $COMMIT"
    echo "----------------------------------------"

    # Mostra as primeiras 20 linhas da contribuição
    git show --no-color --stat --patch --oneline "$COMMIT" | head -n 20

    echo ""
    read -p "Pressione ENTER para continuar para o próximo commit..."
done

echo "Fim da verificação!"
