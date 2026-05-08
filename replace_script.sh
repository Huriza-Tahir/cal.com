#!/bin/bash

# Find files matching the criteria and execute perl replacements
find packages apps -type f \( -name "*.tsx" -o -name "*.ts" -o -name "*.json" -o -name "*.md" -o -name "*.mdx" -o -name "*.css" \) -exec perl -pi -e 's/NEXT_PUBLIC_APP_NAME="Cal.com"/NEXT_PUBLIC_APP_NAME="Meettly"/g' {} +

# Find references to Cal.com and replace with Meettly where appropriate
# Note: we should use a script to replace Cal.com in text but avoid changing calendar, calculation, callbacks, etc.
# Actually, just search and replace Cal.com and cal.com in literal strings in UI code
