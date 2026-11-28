import { Dispatch, MouseEventHandler, SetStateAction, useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { IconButton, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import axios from "axios";
import { useLoginUserContext } from "../../../context/LoginUserContext";
import { useTransactionContext } from "../../../context/TransactionContext";

/**
 * BasicMenu
 *
 * ヘッダーに表示するナビゲーションメニュー。
 *
 * 主な機能：
 * ・スマートフォンでのサイドバーの開閉
 * ・ホーム画面への遷移
 * ・ログアウト処理
 *
 * ログアウト時はCookie、ログイン情報、
 * axiosの認証ヘッダー、取引データを削除し、
 * ログイン画面へ遷移する。
 */

type BasicMenuProps = {
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
  mobileOpen: boolean;
  isClosing: boolean;
};
export default function BasicMenu(props: BasicMenuProps) {
  const { setMobileOpen, mobileOpen, isClosing } = props;
  const { setLoginUser, setToken } = useLoginUserContext();
  const { setTransactions } = useTransactionContext();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleClickHome = () => {
    navigate("/");
  };
  const handleClickLogout = () => {
    Cookies.remove("household-username");
    // setIsLogined(false); これはトークンで判定するから不要
    setLoginUser("");
    Cookies.remove("household-token");
    setToken("");
    delete axios.defaults.headers.common["Authorization"];
    setTransactions([]);
    navigate("/login");
  };

  return (
    <div>
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { md: "none" } }}
        >
          <MenuIcon />
        </IconButton>
        <Button
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          color="inherit"
        >
          <Typography sx={{ fontWeight: "fontWeightBold" }}>KAKE-BO</Typography>
        </Button>
      </Toolbar>

      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          list: {
            "aria-labelledby": "basic-button",
          },
        }}
      >
        <MenuItem onClick={handleClickHome}>ホーム</MenuItem>
        <MenuItem onClick={handleClickLogout}>ログアウト</MenuItem>
      </Menu>
    </div>
  );
}
