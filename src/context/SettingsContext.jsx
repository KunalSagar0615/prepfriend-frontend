import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";
import { userService } from "../services/userService";
import { dashboardService } from "../services/dashboardService";

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const { userId, user, setUser } = useAuth();
  const latest = useRef({ user, setUser });
  latest.current = { user, setUser };
  const generation = useRef(0);
  const owner = useRef(userId);
  if (owner.current !== userId) { owner.current = userId; ++generation.current; }
  const [profile, setProfile] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const loadSettings = useCallback(async () => {
    const request = ++generation.current;
    if (!userId) { setProfile(null); setAnalytics(null); setLoaded(false); setLoading(false); return; }
    const key = `PrepFriend_dashboard_analytics_${userId}`;
    setLoading(true);
    try {
      const cached = localStorage.getItem(key);
      if (cached) setAnalytics(JSON.parse(cached));
    } catch { localStorage.removeItem(key); }
    // Profile is loaded independently from practice analytics.
    try {
      const next = await userService.getProfile();
      if (generation.current !== request) return;
      setProfile(next);
      latest.current.setUser({ ...next, role: next.role ?? latest.current.user?.role });
    } catch {
      if (generation.current === request) setProfile(latest.current.user);
    } finally {
      if (generation.current === request) { setLoading(false); setLoaded(true); }
    }
    try {
      const data = await dashboardService.getAnalytics();
      if (generation.current !== request) return;
      setAnalytics(data);
      localStorage.setItem(key, JSON.stringify(data));
    } catch { /* Keep cached analytics available. */ }
  }, [userId]);
  // No eager request on login: Settings loads its data when opened.
  useEffect(() => {
    if (!userId) { setProfile(null); setAnalytics(null); setLoaded(false); setLoading(false); }
  }, [userId]);
  const refreshSettings = (updated) => {
    if (updated?.id) { ++generation.current; setProfile(updated); setLoaded(true); setLoading(false); }
    else return loadSettings();
  };
  return <SettingsContext.Provider value={{ profile: profile?.id != null && String(profile.id) === String(userId) ? profile : null, analytics, loading, loaded, loadSettings, refreshSettings }}>{children}</SettingsContext.Provider>;
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used inside SettingsProvider");
  return context;
};
