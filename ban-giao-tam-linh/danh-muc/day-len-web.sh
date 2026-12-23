# day.sh <số đợt>
set -e; cd /home/user/tieng-anh; git fetch -q origin main
if [ "$1" != 1 ]; then git checkout -q -B claude/project-thread-ls9h2u origin/main; fi
cd hoc/tam-linh; node chia.js /mnt/project-files/danh-muc; node kiem.js; cd ../..; git add hoc; git diff --cached --quiet && { echo KHONG DOI; exit; }
T=$(tail -30 hoc/tam-linh/danh-sach.js | grep -o '"n":[0-9]*' | cut -d: -f2 | paste -sd+ | bc)
git commit -qm "Tâm linh: dữ liệu đợt $1 ($T mục)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q --force-with-lease -u origin claude/project-thread-ls9h2u 2>&1 | grep -v remote || true
printf 'Before: mục Tâm linh chưa có dữ liệu mới của đợt này.\n\nAfter: mục Tâm linh có %s mục, mỗi mục ghi tên, giải thích và nguồn.\n\nHow: `chia.js` chia các tệp gom vào từng môn, `kiem.js` kiểm khuôn và nguồn trước khi đẩy.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n' $T > /tmp/b.md
R=repos/baominhle77-glitch/tieng-anh; N=$(gh api $R/pulls -f title="Tâm linh: dữ liệu đợt $1 ($T mục)" -f head=claude/project-thread-ls9h2u -f base=main -F draft=true -F body=@/tmp/b.md -q .number)
gh api -X POST $R/pulls/$N/ccr/ready_for_review >/dev/null; sleep 3; gh api -X PUT $R/pulls/$N/merge -f merge_method=squash -q '.message'; echo PR $N tong $T
