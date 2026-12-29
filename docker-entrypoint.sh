#!/bin/sh
set -e

API_URL="${API_URL:-https://bennett-family-api.azurewebsites.net/api}"
ESCAPED=$(printf '%s' "$API_URL" | sed 's/\\/\\\\/g; s/"/\\"/g')
printf '{"apiUrl":"%s"}\n' "$ESCAPED" > /usr/share/nginx/html/config.json

exec "$@"
