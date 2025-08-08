#!/bin/bash
set -e

export FORCE_COLOR=1

SUBCMD="${1:-run}"; shift || true

FILTER="ERROR:trust_store_mac.cc|ERROR:cert_verify_proc_builtin.cc|Error parsing certificate|DevTools listening on ws://|Warning.*electron"

TAGS=""
PARALLEL=""
KEY="${CYPRESS_KEY:-59035a26-00bf-48f0-a0ff-ba51412eead8}"
RECORD="true"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --tags) TAGS="$2"; shift 2;;
    --no-record) RECORD="false"; shift;;
    --key) KEY="$2"; shift 2;;
    *) ARGS+=("$1"); shift;;
  esac
done

if [ -n "$TAGS" ]; then TAGS="${TAGS:-$TAGS}"; fi

CMD="npx cypress $SUBCMD"
if [[ "$SUBCMD" == "run" ]]; then
  [[ "$RECORD" == "true" ]] && CMD="$CMD --record --key $KEY"
  [[ -n "$PARALLEL" ]] && CMD="$CMD --parallel --ci-build-id local-$(date +%s)"
  [[ -n "$TAGS" ]] && CMD="$CMD --env grepTags=$TAGS,grepFilterSpecs=true"
fi

echo "Running: $CMD"
eval "$CMD ${ARGS[@]:-}" 2>&1 | grep -vE "$FILTER"
