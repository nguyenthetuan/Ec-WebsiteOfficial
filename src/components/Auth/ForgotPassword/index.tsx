import Modal from "@/components/Common/Modal";
import axios from "axios";
import { useState } from "react";
import { KeyedMutator } from "swr";
import useSWRMutation from "swr/mutation";
import ValidationItem from "../Signup/ValidationItem";
import Loading from "@/components/UI/Loading";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/lib/store";
import Alert from "@/components/UI/Alert";
interface Props {
  isOpen: boolean;
  onClose: () => void;
  // deleteId: number;
  // refetch: KeyedMutator<any>;
}

export const ModalForgotPassword = ({
  isOpen,
  onClose,
  // deleteId,
  // refetch,
}: Props) => {
  const [showInputCode, setShowInputCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState(null);
  const [formForgotPassword, setFormForgotPassword] = useState<any>({
    email: "",
    newPassword: "",
    confirmPassword: "",
    code: "",
  });

  const resetState = () => {
    setShowInputCode(false);
    setLoading(false);
    setShowAlert(false);
    setError(null);
    setFormForgotPassword({
      email: "",
      newPassword: "",
      confirmPassword: "",
      code: "",
    });
  };

  const sendEmail = async () => {
    try {
      setError(null);
      setLoading(true);
      const response = await axios.post(
        `/api/auth/forgot-password/send-email?email=${formForgotPassword.email}`
      );
      if (response.data.data.Success) {
        setShowInputCode(true);
        setLoading(false);
      } else {
        setError(response.data.data.Message);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const handleValidate = () => {
    let isValid = true;
    const { newPassword, confirmPassword, code } = formForgotPassword;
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
          `/api/auth/forgot-password/reset-password?email=${formForgotPassword.email}&newPassword=${formForgotPassword.newPassword}&code=${formForgotPassword.code}`
        );
        if (response.data.data.Success) {
          setShowAlert(true);
          resetState();
          onClose();
        } else {
          if (response?.data?.data.Message === "Invalid reset code.") {
            setError("Invalid reset code.");
          }
        }
        setLoading(false);
      }
    } catch (error) {}
  };

  const onChange = (key, value) => {
    setFormForgotPassword((prev) => {
      return {
        ...prev,
        [key]: value,
      };
    });
  };

  const passwordValidations = {
    minLength: formForgotPassword.newPassword.length >= 8,
    hasUppercase: /[A-Z]/.test(formForgotPassword.newPassword),
    hasLowercase: /[a-z]/.test(formForgotPassword.newPassword),
    hasNumber: /\d/.test(formForgotPassword.newPassword),
    hasSymbol: /[\W_]/.test(formForgotPassword.newPassword),
    minLengCode: /^\d{4}$/.test(formForgotPassword.code),
    confirmPasswordMatch:
      formForgotPassword.newPassword === formForgotPassword.confirmPassword &&
      formForgotPassword.confirmPassword.length > 0,
  };
  return (
    <Modal isOpen={isOpen}>
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-gray-900 p-6 shadow-2xl">
        {showAlert && (
          <Alert
            severity="info"
            title={"Success"}
            autoHideDuration={6000}
            onClose={() => setShowAlert(false)}
          >
            Forgot password success
          </Alert>
        )}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold pixel-font text-white">
            Reset password
          </h2>
          <button
            className="text-white/60 hover:text-white"
            aria-label="Close password reset dialog"
            onClick={() => {
              resetState();
              onClose();
            }}
          >
            ×
          </button>
        </div>
        <div>
          {!showInputCode ? (
            <p className="text-white/70 text-sm">
              Enter the email address linked to your Pakku account. We'll send
              you a one-time link to reset your password.
            </p>
          ) : (
            <>
              <h3 className="text-2xl font-bold pixel-font text-white">
                Email Verification Code Enter the 4-digit code from your email
              </h3>
              <h6 className="text-1xl font-bold pixel-font text-white">
                into {formForgotPassword.email}
              </h6>
            </>
          )}
        </div>
        {!showInputCode ? (
          <form className="mt-6 space-y-4">
            <input
              type="email"
              className="input-neo focus-glow ring-0 text-lg"
              placeholder="you@example.com"
              onChange={(e) => {
                onChange("email", e.target.value);
              }}
              value={formForgotPassword.email}
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              onClick={sendEmail}
              type="button"
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm w-full"
            >
              {loading ? <Loading height={22} /> : "Send reset link"}
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-5 justify-center items-center w-full bg-transparent">
            <div className="flex flex-col gap-2  sm:grid-cols-2 w-full">
              <label className="block text-sm text-white/60">
                New password
                <input
                  name="newPassword"
                  value={formForgotPassword.newPassword}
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
                  value={formForgotPassword.confirmPassword}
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
                  value={formForgotPassword.code}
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
              className="inline-flex items-center justify-center rounded-xl hover-lift press focus-glow ring-0 border transition-all font-bold bg-cyan-500 text-black border-cyan-400/30 hover:bg-cyan-400 px-6 py-3 text-sm w-full"
              onClick={sendPassword}
            >
              {true ? <Loading height={22} /> : "Send"}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
};
