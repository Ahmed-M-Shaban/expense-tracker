import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

interface InputType {
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  label: string;
  placeholder: string;
  type: string;
}

const Input = ({ value, onChange, label, placeholder, type }: InputType) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const togglePassword = (): void => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <label className="text-[13px] text-slate-800 dark:text-white">
        {label}
      </label>
      <div className="input-box">
        <input
          type={
            type === "password" ? (showPassword ? "text" : "password") : type
          }
          placeholder={placeholder}
          className="w-full bg-transparent outline-none"
          value={value}
          onChange={onChange}
        />

        {type === "password" &&
          (showPassword ? (
            <FaRegEye
              size={22}
              className="text-primary cursor-pointer"
              onClick={() => togglePassword()}
            />
          ) : (
            <FaRegEyeSlash
              size={22}
              className="text-slate-400 cursor-pointer"
              onClick={() => togglePassword()}
            />
          ))}
      </div>
    </div>
  );
};

export default Input;
