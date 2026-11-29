/**
 * Browser calls go through the Next.js rewrite at `/api/*`, so the JWT cookie
 * stays first-party. See `next.config.ts`.
 */
const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

export const API_URL = RAW_API_URL.replace(/\/$/, "") || "/api";

/** Same origin as the app; BetterAuth requests are proxied like everything else. */
export const AUTH_URL = (
  process.env.NEXT_PUBLIC_AUTH_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Server components cannot fetch a relative URL, and they must reach Express
 * directly. `API_ORIGIN` is a server-only variable.
 */
const SERVER_ORIGIN = (
  process.env.API_ORIGIN ?? "http://localhost:5000"
).replace(/\/$/, "");

const SERVER_API_URL = `${SERVER_ORIGIN}/api`;

export class ApiRequestError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.details = details;
  }

  get isUnauthorized() {
    return this.status === 401;
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Seconds. Only used by server fetches; omit for fresh data. */
  revalidate?: number;
}

async function unwrap<T>(response: Response): Promise<T> {
  const text = await response.text();
  let payload: unknown = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!response.ok) {
    const record = (payload ?? {}) as { message?: string; details?: unknown };
    throw new ApiRequestError(
      response.status,
      record.message ?? `Request failed (${response.status})`,
      record.details,
    );
  }

  return payload as T;
}

function buildInit(options: RequestOptions): RequestInit {
  const { body, headers, ...rest } = options;
  // `revalidate` is consumed by apiServer's `next` option, never by fetch.
  delete rest.revalidate;
  return {
    ...rest,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(headers as Record<string, string> | undefined),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  };
}

/** Browser-side call. Relies on the httpOnly JWT cookie. */
export async function apiClient<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...buildInit(options),
    credentials: "include",
    cache: "no-store",
  });
  return unwrap<T>(response);
}

/**
 * Server-component call. Forwards the incoming cookie so Express can verify the
 * JWT — without this every server-rendered request would look anonymous.
 */
export async function apiServer<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();
  const cookie = cookieStore.toString();
  const { revalidate } = options;

  const response = await fetch(`${SERVER_API_URL}${path}`, {
    ...buildInit(options),
    headers: {
      ...(options.body !== undefined
        ? { "Content-Type": "application/json" }
        : {}),
      ...(cookie ? { cookie } : {}),
      ...(options.headers as Record<string, string> | undefined),
    },
    ...(revalidate !== undefined
      ? { next: { revalidate } }
      : { cache: "no-store" as RequestCache }),
  });

  return unwrap<T>(response);
}

/** Server-side helper that returns null instead of throwing on 401. */
export async function apiServerSafe<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T | null> {
  try {
    return await apiServer<T>(path, options);
  } catch (error) {
    if (error instanceof ApiRequestError && error.isUnauthorized) return null;
    if (error instanceof ApiRequestError && error.status === 404) return null;
    throw error;
  }
}
