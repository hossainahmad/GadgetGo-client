"use client";

import { createAuthClient } from "better-auth/react";
import { AUTH_URL } from "./api";

export const authClient = createAuthClient({
  baseURL: AUTH_URL,
  fetchOptions: {
    credentials: "include",
  },
});

export const { signIn, signUp, signOut, useSession } = authClient;
