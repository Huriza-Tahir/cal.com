#!/bin/bash
echo "Searching for brand colors..."
grep -rni "4F46E5" . || echo "Deep Indigo not found"
grep -rni "7C3AED" . || echo "Electric Purple not found"
grep -rni "38BDF8" . || echo "Neon Blue not found"
grep -rni "0F172A" . || echo "Dark Slate not found"
