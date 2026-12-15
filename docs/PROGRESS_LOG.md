# India Market Watch 進捗・対応ログ

新しい記録を上に追記していく（日付は日本時間）。

| 項目 | 内容 |
|---|---|
| リポジトリ | https://github.com/momoogihara/india-market-watch |
| ローカル | `C:\Users\momo suzuki\OpenAI_project\india-market-watch` |
| 作業ブランチ | `claude/project-thread-9flj60`（main 未反映） |

## 現在のポート割り当て

| | sales-system | india-market-watch |
|---|---|---|
| フロント（Next.js） | 3000 | 3001 |
| API（FastAPI） | 8000 | 8001（`/docs` で操作画面） |
| DB（PostgreSQL） | 5433 | 5434 |
| Redis | - | 6379 |

## 未対応・今後の課題

- [ ] EC2 を最新版で起動（SGに3001追加、`.env`に2行追記、`git pull` → prod compose 起動）
- [ ] RSS自動取込：`app/scheduler.py` は10分ごとにログを出すだけ。`/articles/import-rss` の処理を定期実行に組み込む
- [ ] `app/services/rss_fetcher.py` は未使用（`rss_service.py` と重複）→ 整理
- [ ] ChromaDB のデータ（`chroma_db/`）をGit管理し続けるか検討
- [ ] ブラウザのタブ名が初期値「Create Next App」のまま → `frontend/app/layout.tsx` の title を変更
- [ ] `docker-compose.prod.yml` のポート・CORS設定を本番環境に合わせて見直し

---

## 2026-12-16

### EC2で画面（Next.js）まで動かす準備
- 状況：EC2（35.78.122.59、`~/india-market-watch`）は古い版（Streamlit時代、CORS設定なし、画面なし）。ブラウザから :8000 がタイムアウト（セキュリティグループの許可IPが合っていない可能性）
| 変更 | ファイル | 内容 |
|---|---|---|
| 本番構成に画面とRedisを追加 | `docker-compose.prod.yml` | frontend（3001）、redis を追加。Streamlit・DBの設定は従来のまま |
| 画面の本番用イメージ | `frontend/Dockerfile`, `frontend/.dockerignore` | `npm run build` → `npm start`（3001） |
| サーバー側のAPI呼び出し | `frontend/lib/api.ts`, `frontend/services/api.ts` | SSR時は `API_INTERNAL_URL`（api:8000）を使う。EC2自身から公開IPへのアクセスはSGで遮断されるため |
| APIイメージの軽量化 | `.dockerignore` | frontend/・.git・.env をAPIイメージに含めない |
| 設定のひな形 | `.env.example` | `PUBLIC_API_URL`, `CORS_ORIGINS`（本番用）を追記 |
| 手順書 | `README.md` | STEP 1（ローカル）、STEP 2（EC2）を作成 |
| 本番ビルドの型エラー修正 | `frontend/components/articles/ArticleDetailModal.tsx`, `ArticleCard.tsx` | 記事モーダルがレポート用の複製で props 不一致→`next build` 失敗。記事用に作り直し、「Read More」で開くよう接続 |

- 確認結果：`next build` 成功。画面の本番イメージをDocker内で起動し、内部URL経由でダッシュボード（記事108件）が描画されることを確認
- 次にユーザーがやること：SGに 3001 / 8000（自分のIP）を追加、EC2の `.env` に2行追記、`git pull` → `docker compose -f docker-compose.prod.yml up -d --build`
- main への反映：PR #1 をマージ済み（2026-12-16、merge commit `ebdc794`）

## 2026-12-15

### プロジェクト用 CLAUDE.md を作成
- ルートに `CLAUDE.md` を追加（概要・起動とポート・実行前確認・作業ルール・進捗ログ・README書式・表示言語）
- 実行前に確認する操作：main へのプッシュ/マージ/PR作成、DBマイグレーション・データ削除・ChromaDB作り直し、ライブラリ追加/変更、OpenAI大量呼び出し・AWS操作（月$5予算）、.env/APIキー・外部送信、10ファイル以上の変更やファイル削除
- 画面表示は英語（やさしく短く）。sales-system / CASIO INDIA の CLAUDE.md を参考にした

### ポート整理・CORS設定・起動エラー修正
| 変更 | ファイル | 内容 |
|---|---|---|
| CORS許可先を .env 化 | `app/main.py` | `CORS_ORIGINS`（カンマ区切り）を読む。未設定時は `http://localhost:3001` |
| ポート変更 | `docker-compose.yml` | API 8000→8001、DB 5433→5434（sales-system と同時起動のため） |
| フロントのポート | `frontend/package.json` | `next dev -p 3001` |
| フロントの接続先 | `frontend/lib/api.ts`, `frontend/services/api.ts` | 既定の API URL を `http://localhost:8001` に |
| 起動エラー修正 | `requirements.txt` | `sqlalchemy>=2.0,<2.1` に固定 |
| .env のひな形 | `.env.example` | 必要なキーの一覧（値なし） |

- 確認結果：一時回避なしで API（8001）・DB（5434）が起動。3001 からのCORS許可を確認。フロント（3001）でダッシュボードに記事108件・センチメント・セクターランキングが表示され、コンソールエラーなし

## 2026-12-14（インド時間では12-15未明）

### アプリ起動と現状把握
- Docker で起動を確認。API・DB・Redis が稼働、記事108件を取得できることを確認
- **問題1：ポート競合** … 別プロジェクト sales-system が 8000 / 5433 / 3000 を使用中 → 2026-12-15 にポート分けで対応
- **問題2：APIが起動直後に停止（`No module named 'psycopg'`）**
  - 原因：`requirements.txt` で SQLAlchemy のバージョン未固定 → 2.1 が入り、`postgresql://` の標準ドライバが psycopg2 → psycopg(v3) に変更されたため
  - 対応：2026-12-15 に SQLAlchemy を 2.0 系に固定

### 未コミット変更の保存
- 56ファイルをコミットし、ブランチ `claude/project-thread-9flj60` にプッシュ（commit `ac3b2c7`）
- 内容：Redisキャッシュ、メトリクス、処理時間計測・ログ設定、検索のクエリ拡張、Next.js フロント一式、ChromaDB データ更新
- `.env` が含まれていないこと、APIキー等の直書きがないことを確認済み

### AWS アカウント
- アカウントを復活し、有料（従量課金）プランへ移行
- 月額 $5 の予算アラートを設定（指定額に近づくとメール通知）
- サポートプランは Basic（月額料金なし）を確認
