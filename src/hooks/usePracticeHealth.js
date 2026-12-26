import { useEffect, useState } from "react";
import { API_BASE_URL } from "../utils/constants";

export function usePracticeHealth() {
  const [services, setServices] = useState({});
  useEffect(() => {
    let stopped = false, timer, attempts = 0;
    const abort = new AbortController();
    const check = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/warmup`, { signal: abort.signal });
        const data = await response.json();
        if (stopped) return;
        setServices(data.services || {});
        if (data.allReady || (data.allReady === undefined && data.status === "UP")) return;
      } catch { /* Gateway or downstream services still starting. */ }
      if (!stopped && ++attempts < 30) timer = setTimeout(check, 4000);
    };
    check();
    return () => { stopped = true; clearTimeout(timer); abort.abort(); };
  }, []);
  return services;
}
