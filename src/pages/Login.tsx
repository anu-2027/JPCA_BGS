import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Fingerprint } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const Login = () => {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleDigit = (digit: string) => {
    if (pin.length < 4) {
      const newPin = pin + digit;
      setPin(newPin);
      setError("");
      if (newPin.length === 4) {
        setTimeout(() => {
          if (newPin === "1234") {
            navigate("/dashboard");
          } else {
            setError("Invalid PIN. Try 1234");
            setPin("");
          }
        }, 300);
      }
    }
  };

  const handleClear = () => {
    setPin("");
    setError("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center cyber-grid">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card mx-4 w-full max-w-sm rounded-2xl p-8"
      >
        <div className="mb-8 flex flex-col items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 glow-primary"
          >
            <Shield className="h-8 w-8 text-primary" />
          </motion.div>
          <h1 className="font-display text-xl font-bold tracking-wider text-primary">RURAL SHIELD</h1>
          <p className="text-sm text-muted-foreground">Secure Digital Banking</p>
        </div>

        <div className="mb-6 flex justify-center gap-3">
          {[0, 1, 2, 3].map(i => (
            <motion.div
              key={i}
              animate={{ scale: i < pin.length ? 1.2 : 1 }}
              className={`h-3.5 w-3.5 rounded-full border-2 transition-all ${
                i < pin.length
                  ? "border-primary bg-primary glow-primary"
                  : "border-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 text-center text-sm text-destructive"
          >
            {error}
          </motion.p>
        )}

        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => (
            <button
              key={d}
              onClick={() => handleDigit(String(d))}
              className="flex h-14 w-full items-center justify-center rounded-xl bg-secondary text-lg font-semibold transition-all hover:bg-secondary/80 active:scale-95"
            >
              {d}
            </button>
          ))}
          <button onClick={handleClear} className="flex h-14 w-full items-center justify-center rounded-xl text-sm text-muted-foreground transition-all hover:bg-secondary">
            Clear
          </button>
          <button
            onClick={() => handleDigit("0")}
            className="flex h-14 w-full items-center justify-center rounded-xl bg-secondary text-lg font-semibold transition-all hover:bg-secondary/80 active:scale-95"
          >
            0
          </button>
          <button className="flex h-14 w-full items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-secondary">
            <Fingerprint className="h-6 w-6" />
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Demo PIN: <span className="font-display text-primary">1234</span>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
