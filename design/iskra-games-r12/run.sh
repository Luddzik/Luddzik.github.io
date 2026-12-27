#!/bin/zsh
# Codex paints. run.sh ginger-1 siamese-2 ...
cd ${0:a:h}/../..; D=design/iskra-games-r12
for n in "$@"; do r=($D/ref/page-*.png $D/ref/${n%%-*}-*.png); a=(); for i in $r; do a+=(-i $i); done
 cat $D/prompts/base.txt $D/prompts/$n.txt | codex exec --skip-git-repo-check -s workspace-write -c mcp_servers.blender.enabled=false -C "$PWD" -o $D/logs/$n.md $a - > $D/logs/$n.log 2>&1 &
done; wait; ls $D
