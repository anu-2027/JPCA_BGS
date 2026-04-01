import { motion } from "framer-motion";
import { Shield, Bell, Globe, Lock, Smartphone } from "lucide-react";
import { useState } from "react";

const SettingsPage = () => {
  const [language, setLanguage] = useState("en");
  const [notifications, setNotifications] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(5);

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिन्दी" },
    { code: "kn", label: "ಕನ್ನಡ" },
    { code: "ta", label: "தமிழ்" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl space-y-6 pb-8">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Language */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Globe className="h-5 w-5 text-primary" />
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">Language / भाषा</h2>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {languages.map(l => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                language === l.code
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="glass-card rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <Lock className="h-5 w-5 text-primary" />
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">Security</h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Biometric Login</p>
            <p className="text-xs text-muted-foreground">Use fingerprint to login</p>
          </div>
          <button
            onClick={() => setBiometric(!biometric)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              biometric ? "bg-primary" : "bg-muted"
            }`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${
              biometric ? "left-[22px]" : "left-0.5"
            }`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Session Timeout</p>
            <p className="text-xs text-muted-foreground">Auto-logout after inactivity</p>
          </div>
          <select
            value={sessionTimeout}
            onChange={e => setSessionTimeout(Number(e.target.value))}
            className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm focus:border-primary focus:outline-none"
          >
            <option value={2}>2 min</option>
            <option value={5}>5 min</option>
            <option value={10}>10 min</option>
          </select>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">Notifications</h2>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Transaction Alerts</p>
            <p className="text-xs text-muted-foreground">SMS & push for every transaction</p>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              notifications ? "bg-primary" : "bg-muted"
            }`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${
              notifications ? "left-[22px]" : "left-0.5"
            }`} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsPage;
