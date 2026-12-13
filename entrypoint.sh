#!/bin/sh
# Container entrypoint: make the bind-mounted data folders writable by the app
# user, then drop privileges and exec the requested command.
set -e

PUID="${PUID:-1000}"
PGID="${PGID:-1000}"

# Default mounts used by compose.yaml, plus any extra paths supplied by the
# operator (space-separated, e.g. HANDOFF_CHOWN_DIRS="/data /scratch").
for dir in /app/data /app/models /app/handoffs /workspace ${HANDOFF_CHOWN_DIRS:-}; do
    [ -n "$dir" ] || continue
    mkdir -p "$dir" 2>/dev/null || true
    chown -R "$PUID:$PGID" "$dir" 2>/dev/null || true
done

# Tool caches (Mesa shaders, npm, Hugging Face, Playwright browsers) live in
# the app user's home directory, which the image builds as uid 1000. When
# PUID remaps the runtime user, that home would stay owned by 1000 and every
# cache write would fail (for example the Mesa "Permission denied" lines in
# the llama-server output). Hand the home dir and its caches over too.
HOME_DIR="${HOME:-/home/runner}"
mkdir -p "$HOME_DIR/.cache" "$HOME_DIR/.npm" 2>/dev/null || true
chown "$PUID:$PGID" "$HOME_DIR" 2>/dev/null || true
for dir in "$HOME_DIR/.cache" "$HOME_DIR/.npm"; do
    [ -d "$dir" ] || continue
    if [ "$(stat -c %u "$dir" 2>/dev/null)" != "$PUID" ]; then
        chown -R "$PUID:$PGID" "$dir" 2>/dev/null || true
    fi
done

if [ "$(id -u)" = "0" ]; then
    # Keep the supplementary groups Docker added with `group_add` (for
    # example the host's video/render GIDs for /dev/dri). Drop only root (0).
    GROUPS=$(id -G | tr ' ' '\n' | grep -vx '0' | paste -sd, -)
    if [ -n "$GROUPS" ]; then
        exec setpriv --reuid="$PUID" --regid="$PGID" --groups "$GROUPS" "$@"
    fi
    exec setpriv --reuid="$PUID" --regid="$PGID" --clear-groups "$@"
fi

exec "$@"
