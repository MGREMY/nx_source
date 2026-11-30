#!/bin/sh
# Run by the nginx image entrypoint (/docker-entrypoint.d) before nginx starts.
# Replaces every ${VAR} placeholder of config.json with the matching container environment variable, so adding a
# config entry only requires editing config.json. An unset variable becomes an empty string, and the app then falls
# back to its build-time environment.
set -eu

CONFIG=/usr/share/nginx/html/assets/config.json

envsubst < "$CONFIG" > "$CONFIG.tmp"
mv "$CONFIG.tmp" "$CONFIG"
