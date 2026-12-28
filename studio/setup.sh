#!/bin/bash
# Installs everything the studio needs. Run once per fresh workspace: bash studio/setup.sh
set -e; cd "$(dirname "$0")"
pip install --break-system-packages -q kokoro-onnx soundfile scipy numpy playwright opencv-python-headless 2>&1 | grep -i "^error" || true
[ -d node_modules/three ] || npm i --no-save three@0.188.0 @fontsource/lilita-one@6.0.0 >/dev/null
mkdir -p models; B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s models/k.onnx ] || curl -fsSL -o models/k.onnx $B/kokoro-v1.0.int8.onnx
[ -s models/v.bin ] || curl -fsSL -o models/v.bin $B/voices-v1.0.bin
echo "studio ready"
