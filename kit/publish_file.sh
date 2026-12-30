#!/bin/bash
# publish_file.sh <slug>: puts kit/out_<slug>/<slug>.mp4 on the "outbox" branch (one commit, replaced each time, so the repo stays small)
set -e
cd "$(dirname "$0")/.." ; s="$1"; f="kit/out_$s/$s.mp4"; [ -s "$f" ]
b=$(git hash-object -w "$f"); t=$(printf '100644 blob %s\t%s.mp4\n' "$b" "$s" | git mktree)
c=$(git commit-tree "$t" -m "Outbox: $s"); git push -q --force origin "$c:refs/heads/outbox"
echo "https://raw.githubusercontent.com/andrw08/town-shorts/$c/$s.mp4"
