# India Market Watch

インド市場のニュースを集めて、AIで要約・セクター分析し、ダッシュボードとレポートにする個人プロジェクト。
作業ルールは `CLAUDE.md`、作業履歴は `docs/PROGRESS_LOG.md` を参照。

---

## STEP 1: ローカル起動（API・DB・Redis・画面）

### 起動方法
1. `.env.example` をコピーして `.env` を作り、値を入れる
2. API・DB・Redis を起動する
   ```
   docker compose up -d --build
   ```
3. 画面を起動する
   ```
   cd frontend
   npm install
   npm run dev
   ```

### 確認方法
1. http://localhost:8001/docs → APIの操作画面が開く
2. http://localhost:3001 → Dashboard に記事数・センチメント・セクターランキングが表示される

| | ポート | 備考 |
|---|---|---|
| 画面 | 3001 | sales-system（3000）と同時に動かすため |
| API | 8001 | 同上（sales-system は 8000） |
| DB | 5434 | 同上（sales-system は 5433） |

### できていること
- 記事管理・RSS取込（手動実行）、日次/セクターレポート、市場トレンド、PPT出力、RAGチャット・検索
- Next.js の画面（Dashboard / Articles / Market Reports / AI Chat）

### まだ実装していないこと
- RSSの自動取込（定期実行は未実装）
- テストコードの整備

---

## STEP 2: EC2（本番）で動かす

`docker-compose.prod.yml` で API（8000）・画面（3001）・DB・Redis・Streamlit（8501）を起動する。

### 仕組み
```mermaid
flowchart LR
  B[ブラウザ] -->|:3001| F[画面 Next.js]
  B -->|:8000 データ取得| A[API FastAPI]
  F -->|サーバー側描画は内部通信 api:8000| A
  A --> D[(PostgreSQL)]
  A --> R[(Redis)]
```
- 画面の一部はブラウザから直接APIを呼ぶため、**ブラウザから 8000 番にも届く必要がある**
- APIは `CORS_ORIGINS` に書かれた画面のURLからのアクセスだけを受け付ける

### 初回の準備（1回だけ）
1. **AWSコンソール**：EC2 のセキュリティグループに、受信ルールを追加する
   | ポート | 送信元 | 用途 |
   |---|---|---|
   | 3001 | 自分のIP（/32） | 画面 |
   | 8000 | 自分のIP（/32） | API（追加済みなら不要） |
2. **EC2の `.env`** に以下を追記する（IPはEC2のパブリックIP）
   ```
   PUBLIC_API_URL=http://35.78.122.59:8000
   CORS_ORIGINS=http://35.78.122.59:3001
   ```

### 更新・起動手順（毎回）
```
cd ~/india-market-watch
git pull
docker compose -f docker-compose.prod.yml up -d --build
```

### 確認方法
1. `docker compose -f docker-compose.prod.yml ps` → api / frontend / db / redis が `Up`
2. http://35.78.122.59:8000/docs → APIの操作画面が開く
3. http://35.78.122.59:3001 → Dashboard にデータが表示される

### 注意
- **パブリックIPが変わったら**（EC2を停止→起動したときなど）`.env` の2行を書き換え、`--build` 付きで起動し直す。固定したい場合は Elastic IP を検討（公開IPv4は約 $0.005/時間の課金があり、Elastic IP はインスタンス停止中も課金される点に注意。月$5の予算と要確認）
- **メモリ不足**：小さいインスタンス（1GB）では画面のビルドが途中で止まることがある。その場合はスワップを追加する
  ```
  sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
  ```
- 画面が出ない・データが空のとき：`docker compose -f docker-compose.prod.yml logs --tail 50 frontend api`
