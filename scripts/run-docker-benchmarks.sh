#!/usr/bin/env bash
set -euo pipefail

if [[ ! -f Dockerfile ]]; then
  echo "Run this script from the project root (the folder containing Dockerfile)." >&2
  exit 1
fi

docker build -t pdf-library-benchmark .

for library in pdfkit pdfmake puppeteer; do
  echo
  echo "=== ${library}: fresh 1 GiB container ==="
  docker run --rm \
    --memory=1g \
    --memory-swap=1g \
    -v "$PWD/outputs:/app/outputs" \
    pdf-library-benchmark \
    sh -lc "node scripts/benchmark-${library}.js && node scripts/record-cgroup-memory.js ${library}"
done

echo
echo "=== Auditing output counts ==="
node scripts/audit-benchmark-outputs.js
