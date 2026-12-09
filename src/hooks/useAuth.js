import { createContext, useContext } from "react";

// Shared between AuthProvider (which fills it) and useAuth (which reads it).
export const AuthContext = createContext(null);

// Read the logged-in user (or null) from any page or component inside <AuthProvider>.
// Usage:
//   const { user, listIds, logIn, signUp, logOut } = useAuth();
//   listIds: { collectionId, wantListId }, or null while logged out / still loading
//   await logIn(username, password); // throws on wrong username/password-error
//   await signUp(username, password, email);
//   await logOut(); // shows a confirmation toast itself
export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return auth;
}
