import {
  createContext,
  useContext,
  useEffect,
  useState,
  Dispatch,
  SetStateAction,
  ReactNode,
} from "react";
import Cookies from "js-cookie";
import axios from "axios";

/**
 * LoginUserContext
 *
 * アプリケーション全体でログイン情報を管理するContext。
 *
 * 主な機能：
 * ・ログインユーザー名、認証トークン、ローディング状態の管理
 * ・Cookieからログイン情報を取得し、ページ再読み込み時に復元
 * ・認証トークンの有無によるログイン状態の判定
 * ・axiosのデフォルトヘッダーへの認証トークンの設定
 * ・認証ヘッダーの初期化完了をloadingで管理
 *
 * LoginUserProviderで各コンポーネントにログイン情報を提供し、
 * useLoginUserContextを通じて情報の取得・更新を行う。
 *
 * なお、認証トークンの有効性はDjango API側で検証する。
 */

interface LoginUserContextType {
  loginUser: string | undefined;
  setLoginUser: Dispatch<SetStateAction<string | undefined>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  token: string | undefined;
  setToken: Dispatch<SetStateAction<string | undefined>>;
}

export const LoginUserContext = createContext<LoginUserContextType | undefined>(
  undefined,
);

export const LoginUserProvider = (props: { children: ReactNode }) => {
  const { children } = props;
  const [loginUser, setLoginUser] = useState(Cookies.get("household-username"));
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(Cookies.get("household-token"));

  useEffect(() => {
    if (token) {
      //  tokenの有無でログイン状態の判定を行う
      axios.defaults.headers.common["Authorization"] = `Token ${token}`;

      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [token]);

  return (
    <LoginUserContext.Provider
      value={{
        loginUser,
        setLoginUser,
        loading,
        setLoading,
        token,
        setToken,
      }}
    >
      {children}
    </LoginUserContext.Provider>
  );
};

export const useLoginUserContext = () => {
  const context = useContext(LoginUserContext);
  if (!context) {
    throw new Error("グローバルなデータはプロバイダーの中で取得して下さい。");
  }
  return context;
};
