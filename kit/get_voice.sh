#!/bin/bash
# Downloads the open-source Kokoro voice model (Apache-2.0) and checks it.
cd "$(dirname "$0")" && mkdir -p kk && cd kk
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in voices-v1.0.bin kokoro-v1.0.fp16.onnx; do [ -s $f ] || curl -sSL -m 400 -o $f $B/$f; done
sha256sum -c - <<S
c1610a859f3bdea01107e73e50100685af38fff88f5cd8e5c56df109ec880204  kokoro-v1.0.fp16.onnx
bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d  voices-v1.0.bin
S
