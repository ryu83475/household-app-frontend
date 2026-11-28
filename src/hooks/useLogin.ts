import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useLoginUserContext } from "../context/LoginUserContext";

interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

const useLogin = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const { setLoginUser, setToken, setLoading } = useLoginUserContext();
  const navigate = useNavigate();
  const login = async (user: LoginCredentials) => {
    // setLoading ← ログイン成功時はLoginUserContextでfalseにする
    setLoading(true);
    const endpoint = `${API_URL}/auth/`;

    try {
      const res = await axios.post<LoginResponse>(endpoint, {
        username: user.username,
        password: user.password,
      });

      if (!res.data.token) {
        setLoading(false);
        return false;
      }

      Cookies.set("household-token", res.data.token, {
        expires: 7, // 7日後に期限切れ
        sameSite: "strict",
        secure: import.meta.env.PROD,
      });
      Cookies.set("household-username", user.username, {
        expires: 7, // 7日後に期限切れ
        sameSite: "strict",
        secure: import.meta.env.PROD,
      });

      // ここでLoginUserContext.tsxでtokenに依存したuseeffectがloadingをfalseにする
      setToken(res.data.token);
      setLoginUser(user.username);

      navigate("/", { replace: true }); // replace:ログイン後に戻るボタンを押してもログイン画面に戻らない

      return true;
    } catch (error) {
      setLoading(false);
      console.error("ログインに失敗しました。");

      return false;
    }
  };
  return { login };
};

export default useLogin;
