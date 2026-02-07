#!/bin/bash
set -e

echo "🚀 Rails 8プロジェクトを初期化します..."

# Railsプロジェクトを生成（既存のGemfileを上書きしないように）
docker compose run --rm web bash -c "
  gem install rails -v '~> 8.0' && \
  rails new . --force --database=postgresql --skip-git --skip-test
"

echo "✅ Railsプロジェクトの初期化が完了しました！"
