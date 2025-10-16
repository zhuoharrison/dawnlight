#!/bin/bash

# Sync script to copy files from dawnlight-Duckii-AI to dawnlight-Harrison
# This will overwrite existing files but won't delete anything in destination

SOURCE_DIR="/home/zhuoharrison/Workspace/dawnlight-Duckii-AI/"
DEST_DIR="/home/zhuoharrison/Workspace/dawnlight-Harrison/"

echo "Syncing from $SOURCE_DIR to $DEST_DIR"
echo "This will overwrite existing files but won't delete anything in destination."
echo ""

# Use rsync with options:
# -a: archive mode (preserves permissions, timestamps, etc.)
# -v: verbose (show what's being copied)
# --exclude: exclude git files and node_modules
# Note: rsync won't delete files by default (no --delete flag)
rsync -av --exclude='.git' --exclude='node_modules' "$SOURCE_DIR" "$DEST_DIR"

echo ""
echo "Sync completed!"

