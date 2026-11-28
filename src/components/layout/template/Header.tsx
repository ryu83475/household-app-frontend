import { AppBar, Grid, Toolbar, Typography } from "@mui/material";
import BasicMenu from "./BasicMenu";
import { useLoginUserContext } from "../../../context/LoginUserContext";
import { Dispatch, SetStateAction } from "react";

/**
 * Header
 *
 * アプリケーションの上部に固定表示するヘッダー。
 *
 * 主な機能：
 * ・ナビゲーションメニュー（BasicMenu）の表示
 * ・ログインユーザー名の表示
 * ・サイドバーの開閉に必要な状態をBasicMenuへ渡す
 * ・画面サイズに応じたヘッダーの表示幅と位置の調整
 *
 * PCではサイドバーの幅（240px）を考慮して表示し、
 * スマートフォンでは画面全体の幅で表示する。
 */

const drawerWidth = 240;

type HeaderProps = {
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
  mobileOpen: boolean;
  isClosing: boolean;
};

const Header = ({ setMobileOpen, mobileOpen, isClosing }: HeaderProps) => {
  const { loginUser } = useLoginUserContext();
  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <Grid
            container
            sx={{ width: "100%", display: "flex", alignItems: "center" }}
          >
            <Grid size={6}>
              <BasicMenu
                setMobileOpen={setMobileOpen}
                mobileOpen={mobileOpen}
                isClosing={isClosing}
              />
            </Grid>
            <Grid size={6} sx={{ py: 1 }}>
              {/* {props.name} */}
              <Typography
                variant="body1"
                component="div"
                sx={{ flexGrow: 1, fontWeight: "fontWeightBold" }}
              >
                ログインユーザー：{loginUser}
              </Typography>
            </Grid>
          </Grid>
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Header;
