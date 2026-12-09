import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "../hooks/useAuth.js";
import { useToast } from "../hooks/useToast.js";
import * as authService from "../services/authService.js";
import { getDefaultListIds } from "../services/recordListServices.js";

// The ids of the user's collection and wantList, stored on the user at sign up.
// null if logged out, or if this user doesn't have them stored (see fallback below).
function readListIds(user) {
  const collectionId = user?.get("collection_list_id");
  const wantListId = user?.get("wantlist_list_id");
  return collectionId && wantListId ? { collectionId, wantListId } : null;
}

// Keeps the logged-in user for the whole app and lets any child read it via useAuth().
// When user changes (log in / log out), every component using useAuth() re-renders,
// e.g. the routes redirect to /auth or / and BottomNav shows or hides.
export default function AuthProvider({ children }) {
  // Parse remembers the session in localStorage, so a reload stays logged in.
  const [user, setUser] = useState(() => authService.currentUser());
  // works because AuthProvider is inside ToastProvider (see App.jsx)
  const showToast = useToast();

  // Each action calls the authService, then updates user. Errors are not caught here,
  // so the page that called it can show them (e.g. "Invalid username/password").
  const logIn = useCallback(async (username, password) => {
    const loggedIn = await authService.logIn(username, password);
    setUser(loggedIn);
  }, []);

  const signUp = useCallback(async (username, password, email) => {
    const created = await authService.signUp(username, password, email);
    setUser(created);
  }, []);

  // Shows its own toast (success or error), so callers just call logOut().
  // The toast is global, so it stays visible on the login page we're sent to.
  const logOut = useCallback(async () => {
    try {
      await authService.logOut();
      setUser(null);
      showToast("You've been logged out");
    } catch (err) {
      showToast(`Could not log out: ${err.message}`, "error");
    }
  }, [showToast]);

  // ---- TEMPORARY FALLBACK: delete this block after Database cleanup ----
  // Users created before collection_list_id / wantlist_list_id were stored on the user
  // don't have them yet: getDefaultListIds looks them up once and saves them on the user.
  // Remembers which user the ids belong to, so a different user never sees old ids.
  const [fallbackListIds, setFallbackListIds] = useState(null); // { userId, ids }
  useEffect(() => {
    if (!user || readListIds(user)) return;
    let cancelled = false;
    getDefaultListIds()
      .then((ids) => {
        if (!cancelled) setFallbackListIds({ userId: user.id, ids });
      })
      .catch((err) => {
        if (!cancelled) showToast(`Could not load your lists: ${err.message}`, "error");
      });
    return () => {
      cancelled = true;
    };
  }, [user, showToast]);
  // ---- END TEMPORARY FALLBACK ----

  // { collectionId, wantListId } of the logged-in user, null while logged out (or still loading).
  // After the cleanup this becomes: const listIds = useMemo(() => readListIds(user), [user]);
  const listIds = useMemo(
    () =>
      readListIds(user) ??
      // user && fallbackListIds: while logged out both ids are undefined, so the
      // comparison alone would match and read .ids of null
      (user && fallbackListIds?.userId === user.id ? fallbackListIds.ids : null),
    [user, fallbackListIds],
  );

  // useMemo: a new object only when something in it changes, so consumers
  // don't re-render every time the provider renders.
  const value = useMemo(
    () => ({ user, listIds, logIn, signUp, logOut }),
    [user, listIds, logIn, signUp, logOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
