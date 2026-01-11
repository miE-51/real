
import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("user");

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      if (!u) return setUser(null);
      setUser(u);
      const snap = await getDoc(doc(db, "users", u.uid));
      setRole(snap.data()?.role || "user");
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, role }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
