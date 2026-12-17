#!/bin/sh
# Exports every template frame to png/ at its exact size (Windows Edge headless).
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
D="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"
while read id w h; do
  "$E" --headless=new --disable-gpu --hide-scrollbars --window-size=$w,$h --virtual-time-budget=6000 \
    --screenshot="$D/png/$id.png" "file:///$D/lobby-social-templates.html?f=$id" 2>/dev/null
done <<LIST
ig-post 1080 1350
ig-story 1080 1920
tiktok-cover 1080 1920
linkedin-post 1200 627
linkedin-banner 1584 396
x-header 1500 500
youtube-banner 2560 1440
youtube-thumb 1280 720
twitch-banner 1200 480
discord-banner 960 540
LIST
