#!/usr/bin/env bash
# نشر أي تعديل على ملفات الأسئلة (exams/*.json) في خطوة واحدة:
#   1) يعرف الامتحانات اللي اتغيّرت من git
#   2) يولّد صفحات الـSEO بتاعتها بس (tools/mkseo.js --only)
#   3) يزوّد رقم النسخة في sw.js و index.html
#   4) يعمل كوميت بالملفات دي كلها مع بعض ويبعتها
#
# الاستخدام:
#   tools/publish-exams.sh                 # اكتشاف تلقائي من git + كوميت + نشر
#   tools/publish-exams.sh --no-push       # كوميت بس من غير نشر
#   tools/publish-exams.sh --no-commit     # يعمل التوليد وتزوييد النسخة بس (للاختبار)
#   tools/publish-exams.sh --ids a,b,c     # امتحانات محددة بالاسم
#
# ليه ده مهم: صفحة الامتحان الثابتة بتتولّد من ملف الأسئلة، فلو عدّلت سؤال
# وما أعدتش توليد صفحته، الطالب اللي جاي من جوجل هيشوف صياغة غير اللي بيحل بيها.
set -euo pipefail
cd "$(dirname "$0")/.."

PUSH=1
COMMIT=1
IDS=""
while [ $# -gt 0 ]; do
  case "$1" in
    --no-push) PUSH=0 ;;
    --no-commit) COMMIT=0 ;;
    --ids) shift; IDS="${1:-}" ;;
    *) echo "خيار غير معروف: $1" >&2; exit 2 ;;
  esac
  shift
done

if [ -z "$IDS" ]; then
  IDS=$(git status --porcelain exams \
        | awk '{print $NF}' \
        | grep -E '^exams/.+\.json$' \
        | sed 's|^exams/||; s|\.json$||' \
        | sort -u)
  # استثناء: ملفات أسئلة صفحات لسه في الشغل (تحويل صفحات الابتدائي/الإعدادي) — مش جزء من تعديل سؤال
  if [ -f /downloads/converted.txt ]; then
    EXCL=$(grep -vxF -f /downloads/converted.txt <(echo "$IDS") || true)
    if [ -n "$EXCL" ]; then
      echo "مستثنى (شغل صفحات لسه ما اتنشرش): $(echo "$EXCL" | tr '\n' ' ')"
      IDS=$(grep -vxF -f /downloads/converted.txt <(echo "$IDS") || true)
    fi
  fi
  IDS=$(echo "$IDS" | grep -v '^$' | tr '\n' ',' | sed 's/,$//')
fi

if [ -z "$IDS" ]; then
  echo "مفيش ملفات أسئلة اتغيّرت — مفيش حاجة تتعمل."
  exit 0
fi

echo "امتحانات اتغيّرت: $IDS"

# 1) صفحات الـSEO للامتحانات دي بس
node tools/mkseo.js --only "$IDS"

# 2) رقم نسخة جديد
CUR=$(grep -o "elamer-v[0-9]*" sw.js | head -1 | sed 's/elamer-v//')
NEXT=$((CUR + 1))
sed -i "s/const CACHE = 'elamer-v$CUR';/const CACHE = 'elamer-v$NEXT';/" sw.js
sed -i "s/v=$CUR/v=$NEXT/g" index.html
echo "النسخة: v$CUR -> v$NEXT"

# 3) الملفات اللي تتضاف: الأسئلة + صفحاتها + النسخة
FILES=""
for id in $(echo "$IDS" | tr ',' ' '); do
  grade="${id%%-*}"
  slug="${id#*-}"
  FILES="$FILES exams/$id.json $grade/exams/$slug/index.html"
done

if [ "$COMMIT" = "1" ]; then
  git add $FILES tools/mkseo.js sw.js index.html
  git commit -q -m "fix(exams): $IDS — rebuild their SEO pages (v$NEXT)"
  echo "اتعمل كوميت: $(git log --oneline -1)"
fi

if [ "$COMMIT" = "1" ] && [ "$PUSH" = "1" ]; then
  GIT_SSH_COMMAND='ssh -i /home/sandbox/.ssh/el_amer_deploy -o IdentitiesOnly=yes -o StrictHostKeyChecking=no' \
    git push git@github.com:amermath/el-amer.git HEAD:main
  echo "اتنشر. استنى دقيقة وبعدين اتأكد من elamer-v$NEXT على الموقع."
else
  echo "من غير نشر. الملفات جاهزة في الـworking tree."
fi
