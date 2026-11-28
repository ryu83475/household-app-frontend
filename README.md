# 家計簿アプリ | Household App

日々の収入と支出を記録し、カレンダーやグラフで収支を管理できるWebアプリケーションです。

Udemyの教材をベースに、バックエンドのDjangoへの移行や認証機能の追加、本番環境の構築などを行っています。

## スクリーンショット

### カレンダー画面

![カレンダー画面](./docs/calender-image.png)

### レポート画面

![レポート画面](./docs/graph-image.png)

## ローカル環境での起動方法

### 必要な環境

- Node.js（Vite 8に対応するバージョン）
- npm
- Git
- Python（バックエンドの起動に必要）

### 1. リポジトリの取得

```bash
git clone https://github.com/ryu83475/household-app-frontend.git
cd household-app-frontend
```

### 2. フロントエンドのセットアップ

プロジェクトのルートディレクトリで以下のコマンドを実行してください。

```bash
# 環境変数のサンプルをコピー
cp .env.example .env.local

# 依存ライブラリをインストール
npm ci

# 開発サーバーを起動
npm run dev
```

### 3. バックエンドのセットアップ

本アプリケーションを利用するには、Djangoのバックエンドを起動する必要があります。

バックエンドのリポジトリに記載されているREADME.mdに従って、環境構築および開発サーバーの起動を行ってください。
https://github.com/ryu83475/household-app-backend.git

バックエンドの起動URL：

http://localhost:8000

### 4. ブラウザでアクセス

以下のURLにアクセスしてください。

http://localhost:5173

## 主な機能

- ユーザー認証
- 収入・支出の登録・編集・削除
- カレンダーによる収支管理
- 日別・月別の収支集計
- グラフによる収支の可視化

## 使用技術

### フロントエンド

- React 19
- TypeScript 5
- Vite 8
- Material UI 7
- React Router 7
- React Context
- FullCalendar 6
- Chart.js 4
- React Hook Form
- Zod
- Axios

### バックエンド

- Python
- Django
- Django REST Framework

### インフラ（本番環境の構成予定）

- Raspberry Pi
- Nginx
- Gunicorn
- systemd
- Let's Encrypt

## システム構成

フロントエンドとバックエンドを分離した構成を採用しています。ReactからREST APIを通じてDjangoと通信します。

## コマンド一覧

| コマンド          | 内容                         |
| ----------------- | ---------------------------- |
| `npm ci`          | 依存ライブラリのインストール |
| `npm run dev`     | 開発サーバーの起動           |
| `npm run build`   | 本番用ビルド                 |
| `npm run preview` | ビルド結果のプレビュー       |
| `npm test`        | Vitestの起動                 |
| `npx vitest run`  | テストを一度だけ実行         |

## デプロイ

フロントエンドはローカル環境でビルドします。

```bash
npm run build
```

ビルド成果物は `dist/` ディレクトリに生成されます。

本番環境では、ビルド成果物をRaspberry Piに転送し、Nginxで静的ファイルを配信する構成を予定しています。

バックエンドはGunicornで稼働させ、Nginxを通じてAPIリクエストを処理します。
