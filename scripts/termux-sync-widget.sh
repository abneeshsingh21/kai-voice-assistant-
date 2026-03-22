#!/data/data/com.termux/files/usr/bin/bash
# Kai OAuth Sync Widget
# Syncs Claude Code tokens to Kai on l36 server
# Place in ~/.shortcuts/ on phone for Termux:Widget

termux-toast "Syncing Kai auth..."

# Run sync on l36 server
SERVER="${KAI_SERVER:-${CLAWDBOT_SERVER:-l36}}"
RESULT=$(ssh "$SERVER" '/home/admin/kai/scripts/sync-claude-code-auth.sh' 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -eq 0 ]; then
    # Extract expiry time from output
    EXPIRY=$(echo "$RESULT" | grep "Token expires:" | cut -d: -f2-)

    termux-vibrate -d 100
    termux-toast "Kai synced! Expires:${EXPIRY}"

    # Optional: restart kai service
    ssh "$SERVER" 'systemctl --user restart kai' 2>/dev/null
else
    termux-vibrate -d 300
    termux-toast "Sync failed: ${RESULT}"
fi
