#!/bin/bash
mkdir -p designs
i=0
for f in /tmp/file_attachments/Snuffel/*.zip; do
  unzip -p "$f" screen.png > "designs/screen_$i.png"
  unzip -p "$f" code.html > "designs/code_$i.html"
  i=$((i+1))
done
