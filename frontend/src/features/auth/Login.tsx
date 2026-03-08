import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, type FormEventHandler } from "react";

import Input from "../../components/inputs/Input";
import { validateEmail } from "../../utils/helper";
import AuthLayout from "../../components/layouts/AuthLayout";
import { useLoginMutation } from "./authApiSlice";
import useAuth from "../../hooks/useAuth";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const userData = useAuth();
  const [login, { isLoading }] = useLoginMutation();

  const handleLogin: FormEventHandler = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter the password.");
      return;
    }

    setError("");

    // LOGIN API CALL
    if (!isLoading) {
      await login({ email, password }).unwrap();

      navigate("/", { replace: true });
    }
  };

  useEffect(() => {
    if (userData) {
      navigate("/");
    }
  }, [navigate, userData]);

  if (userData) return;

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">{t("welcome")}</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          {t("login-text")}
        </p>

        <form onSubmit={(e) => handleLogin(e)}>
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label={t("email-address")}
            placeholder="john@example.com"
            type="text"
          />

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label={t("password")}
            placeholder={t("password-place")}
            type="password"
          />

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button
            type="submit"
            className={`btn-primary ${isLoading && "cursor-not-allowed"}`}
          >
            {t("login")}
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            {t("dont-have")}{" "}
            <Link to="/signup" className="font-medium text-primary underline">
              {t("signup")}
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
