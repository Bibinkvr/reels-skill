#!/usr/bin/env bash
set -euo pipefail

has() { command -v "$1" >/dev/null 2>&1; }
report() {
  local name="$1" status="$2" detail="$3"
  printf '%-18s %-10s %s\n' "$name" "$status" "$detail"
}

printf '%-18s %-10s %s\n' "CHECK" "STATUS" "DETAIL"
for cmd in node npm ffmpeg ffprobe python3; do
  if has "$cmd"; then
    case "$cmd" in
      node) v="$(node --version)" ;;
      npm) v="$(npm --version)" ;;
      ffmpeg) v="$(ffmpeg -version | head -n1)" ;;
      ffprobe) v="$(ffprobe -version | head -n1)" ;;
      python3) v="$(python3 --version)" ;;
    esac
    report "$cmd" "OK" "$v"
  else
    report "$cmd" "MISSING" "Install before rendering"
  fi
done

if has nvidia-smi; then
  report "NVIDIA GPU" "OK" "$(nvidia-smi --query-gpu=name --format=csv,noheader | paste -sd ';' -)"
else
  report "NVIDIA GPU" "OPTIONAL" "Not detected; CPU rendering may be used"
fi

python3 - <<'PY'
import importlib.util
for module in ("numpy", "PIL", "pocketsphinx", "kokoro_onnx", "soundfile"):
    print(f"{module:18} {'OK' if importlib.util.find_spec(module) else 'OPTIONAL/MISSING'}")
PY

if has node && node -e "const v=Number(process.versions.node.split('.')[0]);process.exit(v>=18?0:1)"; then
  report "Node version" "OK" "Node.js 18 or newer"
else
  report "Node version" "FAIL" "Node.js 18 or newer is required"
fi

printf '\nThis script checks availability only; it does not install dependencies or verify a successful Remotion render.\n'
