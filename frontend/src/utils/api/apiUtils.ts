import { env } from "../../env";

export const apiFetch = async (url: string, options: RequestInit = {}) => {
  const headers: Record<string, string> = { ...(options.headers as Record<string, string>) };
  if (options.body) headers["Content-Type"] = "application/json";
  const res = await fetch(`${env.API_BASE}${url}`, { ...options, headers });

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`El backend no respondió correctamente (HTTP ${res.status})`);
  }
  if (!res.ok) throw new Error(data.message || "API error");
  return data;
};
