import { useEffect, useState } from "react";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import WebPage from "./pages/WebPage.jsx";
import MyOrdersPage from "./pages/MyOrdersPage.jsx";
import { clearSession, getProfile, hasSession } from "./lib/api.js";

function navigate(path, replace = false) {
  window.history[replace ? "replaceState" : "pushState"]({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(hasSession);
  const [sessionError, setSessionError] = useState("");
  const [sessionAttempt, setSessionAttempt] = useState(0);

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname);
    const expireSession = () => {
      clearSession();
      setUser(null);
      navigate("/login", true);
    };
    window.addEventListener("popstate", updatePath);
    window.addEventListener("session-expired", expireSession);
    return () => {
      window.removeEventListener("popstate", updatePath);
      window.removeEventListener("session-expired", expireSession);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!hasSession()) return;
    getProfile()
      .then(({ user: profile }) => {
        if (!cancelled) setUser(profile);
      })
      .catch((error) => {
        if (cancelled) return;
        if (error.status === 401 || error.status === 404) {
          clearSession();
          setUser(null);
        } else {
          setSessionError(error.message);
        }
      })
      .finally(() => { if (!cancelled) setCheckingSession(false); });
    return () => { cancelled = true; };
  }, [sessionAttempt]);

  useEffect(() => {
    if (checkingSession || sessionError) return;
    if (pathname === "/admin" && user?.role !== "ADMIN") navigate(user ? "/" : "/login", true);
    if (["/login", "/register"].includes(pathname) && user) navigate(user.role === "ADMIN" ? "/admin" : "/", true);
  }, [pathname, checkingSession, sessionError, user]);

  const handleAuth = (nextUser) => {
    setUser(nextUser);
    navigate(nextUser.role === "ADMIN" ? "/admin" : "/", true);
  };
  const handleLogout = () => {
    clearSession();
    setUser(null);
    setSessionError("");
    navigate("/");
  };

  if (checkingSession) return <main className="grid min-h-screen place-items-center bg-[#f7f8f3] text-[#172018]">Memeriksa sesi...</main>;
  if (sessionError) return <main className="grid min-h-screen place-items-center bg-[#f7f8f3] p-5 text-[#172018]"><div className="max-w-md text-center"><p role="alert">{sessionError}</p><button onClick={() => { setSessionError(""); setCheckingSession(true); setSessionAttempt((attempt) => attempt + 1); }} className="mt-5 rounded-xl bg-[#172018] px-5 py-3 text-white">Coba lagi</button><button onClick={handleLogout} className="ml-4 underline">Keluar</button></div></main>;
  if (pathname === "/admin") return user?.role === "ADMIN" ? <AdminDashboard user={user} onExit={() => navigate("/")} onLogout={handleLogout} /> : null;
  if (pathname === "/pesanan-saya") return <MyOrdersPage user={user} onLogin={() => navigate("/login")} />;

  return <WebPage
    user={user}
    initialAuthMode={pathname === "/register" ? "register" : pathname === "/login" ? "login" : null}
    onOpenAuth={(mode) => navigate(mode === "register" ? "/register" : "/login")}
    onCloseAuth={() => navigate("/", true)}
    onAuth={handleAuth}
    onLogout={handleLogout}
    onAdmin={() => navigate(user?.role === "ADMIN" ? "/admin" : "/login")}
  />;
}
