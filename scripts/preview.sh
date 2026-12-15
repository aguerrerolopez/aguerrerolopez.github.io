#!/bin/bash
# Build from local sources only. No deployment or analytics.
set -eu
cd "$(dirname "$0")/.."
export JEKYLL_NO_BUNDLER_REQUIRE=true
bundle exec jekyll build --config _config.yml,_config.preview.yml
exec python3 scripts/preview_site.py
