import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, type FormEventHandler } from "react";

import Input from "../../components/inputs/Input";
import { validateEmail } from "../../utils/helper";
import AuthLayout from "../../components/layouts/AuthLayout";
import ProfilePhotoSelector from "../../components/inputs/ProfilePhotoSelector";
import { useSignupMutation } from "./authApiSlice";
import useAuth from "../../hooks/useAuth";
import { useTranslation } from "react-i18next";

const Signup = () => {
  const { t } = useTranslation();
  const [profilePic, setProfilePic] = useState<File | undefined>(undefined);
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const userData = useAuth();
  const [signup, { isLoading }] = useSignupMutation();

  const handleSignup: FormEventHandler = async (e) => {
    e.preventDefault();

    if (!fullName) {
      setError("Please enter your name.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter the password.");
      return;
    }

    setError("");

    // SIGNUP API CALL
    if (!isLoading) {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("email", email);
      formData.append("password", password);
      if (profilePic) formData.append("profileImage", profilePic);

      await signup(formData).unwrap();

      navigate("/");
    }
  };

  useEffect(() => {
    if (userData) {
      navigate("/", { replace: true });
    }
  }, [userData, navigate]);

  if (userData) return;

  return (
    <AuthLayout>
      <div className="lg:w-[100%] h-auto md:h-full mt-10 md:mb-0 flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">
          {t("create-account")}
        </h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          {t("signup-text")}
        </p>

        <form onSubmit={handleSignup}>
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label={t("full-name")}
              placeholder={t("full-name-place")}
              type="text"
            />

            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label={t("email-address")}
              placeholder="john@example.com"
              type="text"
            />

            <div className="col-span-2">
              <Input
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                label={t("password")}
                placeholder={t("password-place")}
                type="password"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button type="submit" className="btn-primary">
            {t("signup")}
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            {t("have-account")}{" "}
            <Link to="/login" className="font-medium text-primary underline">
              {t("login")}
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Signup;
