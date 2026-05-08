#!/bin/bash
# Hostinger tries to run npm install or yarn install with --non-interactive
# Yarn 4.x deprecates this and it causes issues.
# Also, we need to set YARN_ENABLE_IMMUTABLE_INSTALLS=false to avoid issues if lockfile differs.

# Create an npmrc file to fallback
echo "legacy-peer-deps=true" > .npmrc
echo "engine-strict=false" >> .npmrc
