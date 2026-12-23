# bash dang.sh : đăng mọi dòng SAN SANG trong hang-doi.md. Lỗi thì ghi vào loi-dang.md, không đăng bộ đó.
cd /home/user/tieng-anh || exit 1; Q=/mnt/project-files/tam-linh-bai; git fetch -q origin main; git checkout -q -B claude/project-thread-ls9h2u origin/main || exit 1
B=hoc/tam-linh/bai; ok=""; IFS=$'\n'
for l in $(grep -E '^SAN SANG' $Q/hang-doi.md | sort -u); do NN=$(echo "$l"|cut -d'|' -f2|tr -d ' '); P=$(echo "$l"|cut -d'|' -f3|tr -d ' '); I=$(echo "$l"|cut -d'|' -f4|tr -d ' '); K=${P##*/}; D=$Q/$(dirname "$P")
 K=${K#bai-}; K=${K%.js}
 R=$(node $B/kiem-bai.js "$D" "$K" $I 2>&1); if ! echo "$R" | grep -q '^OK'; then echo "LOI $P"; echo "$R"|head -8; { echo "## $(TZ=Asia/Ho_Chi_Minh date +%H:%M) $P"; echo "$R"|head -40; } >> $Q/loi-dang.md; continue; fi
 CU=0; grep -q "\"$K\"" $B/khai.json && CU=1
 for x in nguon hinh bai; do [ -f "$D/$x-$K.js" ] && cp "$D/$x-$K.js" $B/; done
 node -e 'const f="'$B'/khai.json",k=JSON.parse(require("fs").readFileSync(f));const a=k["'$NN'"]=k["'$NN'"]||[];a.includes("'$K'")||a.push("'$K'");require("fs").writeFileSync(f,JSON.stringify(k,null,1)+"\n");const g="'$B'/khai-id.json",fs=require("fs"),c=fs.existsSync(g)?JSON.parse(fs.readFileSync(g)):{},I="'$I'".split(",").filter(Boolean),n="'$K'",da=a.filter(x=>x===n).length;if(!I.length)delete c[n];else if(!c[n]&&'$CU')0;else c[n]=[...new Set((c[n]||[]).concat(I))];fs.writeFileSync(g,JSON.stringify(c,null,1)+"\n")'
 if node $B/kiem-bai.js --dung; then ok="$ok $P${I:+:$I}"; git add hoc; git commit -qm "Tâm linh: bài $K

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; else echo "LOI dung $P"; echo "## $P: --dung lỗi (trùng id hoặc sai môn)" >> $Q/loi-dang.md; git checkout -q -- hoc; git clean -fdq $B; fi
done
[ -z "$ok" ] && { echo KHONG CO; exit; }
git push -q --force-with-lease -u origin claude/project-thread-ls9h2u 2>&1 | grep -v remote
printf 'Before: các môn này chưa có bài học.\n\nAfter: mục Tâm linh có thêm bài:%s.\n\nHow: bài nạp khi mở môn; đã qua kiem-bai.js (nguồn, hình, ảnh có giấy phép, đủ phần).\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n' "$ok" > /tmp/b2.md
R=repos/baominhle77-glitch/tieng-anh; N=$(gh api $R/pulls -f title="Tâm linh: thêm bài học$ok" -f head=claude/project-thread-ls9h2u -f base=main -F draft=true -F body=@/tmp/b2.md -q .number)
gh api -X POST $R/pulls/$N/ccr/ready_for_review >/dev/null; sleep 3; M=$(gh api -X PUT $R/pulls/$N/merge -f merge_method=squash -q .merged); echo "PR $N merged=$M:$ok"
[ "$M" = true ] && { IFS=' '; for P in $ok; do I=""; case $P in *:*) I=${P#*:}; P=${P%%:*};; esac; sed -i -E "s#^SAN SANG( \|[^|]*\| *$P *${I:+\| *$I *})\$#DA LEN\1 | PR $N#" $Q/hang-doi.md; done; }
