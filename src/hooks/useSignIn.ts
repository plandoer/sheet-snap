import { useGroupContext } from "@/context/GroupContext";
import { useUser } from "@/context/UserContext";
import { handleSignIn, handleSignOut } from "@/utils/authUtils";
import { useCallback, useState } from "react";

export function useSignIn() {
  const [isLoading, setIsLoading] = useState(false);
  const { setUser } = useUser();
  const { resetCurrentGroup } = useGroupContext();

  async function signIn(): Promise<void> {
    try {
      setIsLoading(true);
      const userInfo = await handleSignIn();
      setUser(userInfo);
    } catch (error: unknown) {
      console.error("Sign in failed:", error);
      return Promise.reject(error);
    } finally {
      setIsLoading(false);
    }
  }

  const signOut = useCallback(async () => {
    try {
      setIsLoading(true);
      setUser(null);
      await resetCurrentGroup();
      await handleSignOut();
    } catch (error: unknown) {
      console.error("Sign out failed:", error);
      return Promise.reject(error);
    } finally {
      setIsLoading(false);
    }
  }, [setUser, resetCurrentGroup]);

  return {
    isLoading,
    signIn,
    signOut,
  };
}
