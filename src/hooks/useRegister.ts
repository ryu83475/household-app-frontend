import { useNavigate } from "react-router-dom";
import axios from "axios";

interface RegisterCredentials {
  username: string;
  password: string;
}

export const useRegister = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const register = async (user: RegisterCredentials) => {
    const endpoint = `${API_URL}/api/users/`;

    try {
      const res = await axios.post(endpoint, {
        username: user.username,
        password: user.password,
      });

      if (Object.keys(res.data).length > 0) {
        navigate("/registersucceeded", {
          replace: true,
          state: { name: user.username },
        });
      } else {
        console.error("登録失敗");
        navigate("/registerfailed");
      }
    } catch (e) {
      navigate("/registerfailed");
    }
  };
  return { register };
};
