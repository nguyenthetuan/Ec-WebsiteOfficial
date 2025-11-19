"use client";
import { useState, useEffect } from "react";
import { Globe, ShieldCheck, Smartphone, Bell } from "lucide-react";
import useSWR from "swr";
import axios from "axios";
import Loading from "@/components/UI/Loading";
import ValidationItem from "@/components/Auth/Signup/ValidationItem";
import Alert from "@/components/UI/Alert";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/lib/store";
import { logoutUser } from "@/lib/store/authSlice";
import { clearCart } from "@/lib/store/cartSlice";
const AuthenticationMethod = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [showInputCode, setShowInputCode] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState(null);
  const [formChangePassword, setFormChangePassword] = useState<any>({
    email: localStorage.getItem("email"),
    newPassword: "",
    confirmPassword: "",
    code: "",
  });
  const email = localStorage.getItem("email");
  const sendEmail = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `/api/account/profile/change-password/send-email?email=${email}`
      );
      if (response.data.data.Success) {
        setShowInputCode(true);
      }
      setLoading(false);
    } catch (error) {}
  };

  const onChange = (key, value) => {
    setFormChangePassword((prev) => {
      return {
        ...prev,
        [key]: value,
      };
    });
  };

  const handleValidate = () => {
    let isValid = true;
    const { newPassword, confirmPassword, code } = formChangePassword;
    if (!/[a-z]/.test(newPassword)) {
      isValid = false;
    } else if (!/[A-Z]/.test(newPassword)) {
      isValid = false;
    } else if (!/[0-9]/.test(newPassword)) {
      isValid = false;
    } else if (!/[!@#$%^&*]/.test(newPassword)) {
      isValid = false;
    } else if (newPassword.length < 8) {
      isValid = false;
    }
    if (confirmPassword.length === 0) {
      isValid = false;
    } else if (newPassword !== confirmPassword) {
      isValid = false;
    }
    if (!/^\d{4}$/.test(code)) {
      isValid = false;
    }
    return isValid;
  };

  const sendPassword = async () => {
    try {
      if (handleValidate()) {
        setLoading(true);
        const response = await axios.post(
          `/api/account/profile/change-password/reset-password?email=${email}&newPassword=${formChangePassword.newPassword}&code=${formChangePassword.code}`
        );
        console.log("respomse", response);

        if (response.data.data.Success) {
          setShowAlert(true);
          await dispatch(logoutUser()).unwrap();
          dispatch(clearCart());
        } else {
          if (response?.data?.data.Message === "Invalid reset code.") {
            setError("Invalid reset code.");
          }
        }
        setLoading(false);
      }
    } catch (error) {}
  };
  const passwordValidations = {
    minLength: formChangePassword.newPassword.length >= 8,
    hasUppercase: /[A-Z]/.test(formChangePassword.newPassword),
    hasLowercase: /[a-z]/.test(formChangePassword.newPassword),
    hasNumber: /\d/.test(formChangePassword.newPassword),
    hasSymbol: /[\W_]/.test(formChangePassword.newPassword),
    minLengCode: /^\d{4}$/.test(formChangePassword.code),
    confirmPasswordMatch:
      formChangePassword.newPassword === formChangePassword.confirmPassword &&
      formChangePassword.confirmPassword.length > 0,
  };
  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {showAlert && (
        <Alert
          severity="info"
          title={"Success"}
          autoHideDuration={6000}
          onClose={() => setShowAlert(false)}
        >
          Change password success
        </Alert>
      )}
      <div className="flex flex-col gap-4 md:items-center md:justify-between">
        <div>
          {!showInputCode ? (
            <h1 className="text-4xl font-bold pixel-font text-white">
              Choose Method Authentication
            </h1>
          ) : (
            <>
              <h3 className="text-2xl font-bold pixel-font text-white">
                Email Verification Code Enter the 6-digit code from your email
              </h3>
              <h6 className="text-1xl font-bold pixel-font text-white">
                into {email}
              </h6>
              <h6 className="text-1xl font-bold pixel-font text-white">
                Reset Password Please enter least 8, including English letters,
                numbers and special characters.
              </h6>
            </>
          )}
        </div>
        <div className="flex w-full items-center flex flex-col">
          {!showInputCode ? (
            <>
              <button
                className="w-[50%] font-bold py-3 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors disabled:opacity-60 flex justify-center items-center"
                onClick={sendEmail}
              >
                {loading ? <Loading height={22} /> : "Send Email"}
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-5 justify-center items-center w-full bg-transparent">
              <div className="flex flex-col gap-2  sm:grid-cols-2 w-[50%]">
                <label className="block text-sm text-white/60">
                  New password
                  <input
                    name="newPassword"
                    value={formChangePassword.newPassword}
                    onChange={(e) => {
                      onChange("newPassword", e.target.value);
                    }}
                    type="password"
                    className="mt-1 w-full rounded-lg border px-4 py-4 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                  />
                </label>
                <label className="block text-sm text-white/60">
                  Confirm new password
                  <input
                    name="confirmPassword"
                    value={formChangePassword.confirmPassword}
                    onChange={(e) => {
                      onChange("confirmPassword", e.target.value);
                    }}
                    type="password"
                    className="mt-1 w-full rounded-lg border px-4 py-4 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                  />
                </label>
                <label className="block text-sm text-white/60">
                  OTP
                  <input
                    type="text"
                    maxLength={6}
                    inputMode="numeric"
                    pattern="\d{4}"
                    className="mt-1 w-full rounded-lg border px-4 py-4 border-white/20 bg-black/40 text-white focus:border-cyan-400"
                    placeholder="••••"
                    aria-label="Two factor authentication code"
                    required
                    value={formChangePassword.code}
                    onChange={(e) => {
                      onChange("code", e.target.value);
                    }}
                  />
                </label>
              </div>
              <div className="space-y-3 p-4 bg-gray-800/30 rounded-lg border border-gray-700">
                <h4 className="text-white font-medium text-sm mb-2">
                  Password and OTP Requirements:
                </h4>
                <ValidationItem
                  isValid={passwordValidations.minLength}
                  text="Email at least 8 characters"
                />
                <ValidationItem
                  isValid={passwordValidations.hasUppercase}
                  text="Contains uppercase letter (A-Z)"
                />
                <ValidationItem
                  isValid={passwordValidations.hasLowercase}
                  text="Contains lowercase letter (a-z)"
                />
                <ValidationItem
                  isValid={passwordValidations.hasNumber}
                  text="Contains number (0-9)"
                />
                <ValidationItem
                  isValid={passwordValidations.hasSymbol}
                  text="Contains special character (!@#$%^&*)"
                />
                <ValidationItem
                  isValid={passwordValidations.hasSymbol}
                  text="Contains special character (!@#$%^&*)"
                />
                <ValidationItem
                  isValid={passwordValidations.confirmPasswordMatch}
                  text="Confirm new password do not match"
                />
                <ValidationItem
                  isValid={passwordValidations.minLengCode}
                  text="OTP must be exactly 4 digits"
                />
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                className="w-[50%] font-bold py-3 rounded-xl bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors disabled:opacity-60"
                onClick={sendPassword}
              >
                {loading ? <Loading height={22} /> : "Send"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthenticationMethod;
