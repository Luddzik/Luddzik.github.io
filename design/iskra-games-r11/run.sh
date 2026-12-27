#!/bin/zsh
# Codex paints and reviews. run.sh ginger-a siamese-b review ...
cd ${0:a:h}/../..; D=design/iskra-games-r11
for n in "$@"; do r=($D/ref/page-reference.png); [[ $n == ginger* ]] && r+=($D/ref/ginger-*.png); [[ $n == siamese* ]] && r+=($D/ref/siamese-*.png); f=($D/prompts/base.txt $D/prompts/$n.txt)
 [[ $n == review* ]] && r=($D/ref/page-*.png $D/ref/opening-*.png $D/ref/ginger-store.png $D/ref/siamese-icon.png) && f=($D/prompts/$n.txt)
 [[ $n == review2* ]] && r=($D/ref2/*.png)
 a=(); for i in $r; do a+=(-i $i); done
 cat $f | codex exec --skip-git-repo-check -s workspace-write -c mcp_servers.blender.enabled=false -C "$PWD" -o $D/logs/$n.md $a - > $D/logs/$n.log 2>&1 &
done; wait; ls $D
