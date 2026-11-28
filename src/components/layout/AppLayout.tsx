import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import { Outlet } from "react-router-dom";
import Sidebar from "../common/SideBar";
import { useTransactionContext } from "../../context/TransactionContext";
import Header from "./template/Header";
import { useEffect, useState } from "react";
import { useLoginUserContext } from "../../context/LoginUserContext";

/**
 * AppLayout
 *
 * アプリケーション全体の共通レイアウトを管理するコンポーネント。
 *
 * 主な機能：
 * ・ヘッダー、サイドバー、メインコンテンツの配置
 * ・画面サイズに応じたレスポンシブレイアウト
 * ・スマートフォンでのサイドバーの開閉状態の管理
 * ・認証情報の初期化完了後、Django APIから取引データを取得
 * ・Outletを使用した各ページの表示
 *
 * ヘッダーとサイドバーを共通化し、
 * ページ遷移時はメインコンテンツを切り替える。
 */

const drawerWidth = 240;

export default function AppLayout() {
  const { onGetTransactions } = useTransactionContext();
  const { token, loading } = useLoginUserContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Djangoからデータを取得する処理
  useEffect(() => {
    if (token && !loading) {
      onGetTransactions();
    }
  }, [token, loading]);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  return (
    <Box
      sx={{
        display: { md: "flex" },
        bgcolor: (theme) => theme.palette.grey[100],
        minHeight: "100vh",
      }}
    >
      <CssBaseline />
      {/* ヘッダー */}
      <Header
        setMobileOpen={setMobileOpen}
        mobileOpen={mobileOpen}
        isClosing={isClosing}
      />
      {/* サイドバー */}
      <Sidebar
        drawerWidth={drawerWidth}
        mobileOpen={mobileOpen}
        handleDrawerClose={handleDrawerClose}
        handleDrawerTransitionEnd={handleDrawerTransitionEnd}
      />
      {/* メインコンテンツ */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
