export const TOKEN_KEY = 'adminToken';
export const USER_KEY  = 'adminInfo';

// Bên Web chạy thẳng ở máy tính nên dùng localhost là chuẩn
const base = 'http://localhost:3000'; 
export const BASE_URL = base;
const API = `${base}/api`;

/** Core fetch wrapper */
export async function request<T>(
  path: string,
  options: RequestInit = {},
  needAuth = false
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as any),
  };

  // 👇 SỰ KHÁC BIỆT: Dùng localStorage thay cho AsyncStorage
  if (needAuth) {
    const token = localStorage.getItem(TOKEN_KEY); // Không cần await
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API}${path}`, { ...options, headers });

  let data: any = null;
  const ct = res.headers?.get?.('content-type') || '';
  if (res.status !== 204) {
    if (ct.includes('application/json')) {
      data = await res.json().catch(() => ({}));
    } else {
      data = await res.text().catch(() => '');
    }
  }

   if (!res.ok) {
    const message =
      (data && (data.message || data.error)) || `HTTP ${res.status}`;

    const err: any = new Error(message);
    err.status = res.status;
    err.data = data;
    err.code = data?.code; 
    throw err;
  }

  return (data as T) ?? (undefined as unknown as T);
}

/** Convenience helpers */
type GetInit = Omit<RequestInit, 'method' | 'body'>;

export async function get<T>(
  path: string,
  options: GetInit = {},
  needAuth = false
): Promise<T> {
  return request<T>(path, { ...options, method: 'GET' }, needAuth);
}

export async function post<T>(
  path: string,
  body?: any,
  options: GetInit = {},
  needAuth = false
): Promise<T> {
  return request<T>(
    path,
    { ...options, method: 'POST', body: JSON.stringify(body ?? {}) },
    needAuth
  );
}

export async function patch<T>(
  path: string,
  body?: any,
  options: GetInit = {},
  needAuth = false
) {
  return request<T>(
    path,
    { ...options, method: 'PATCH', body: JSON.stringify(body ?? {}) },
    needAuth
  );
}

export async function del<T>(
  path: string,
  options: GetInit = {},
  needAuth = false
) {
  return request<T>(path, { ...options, method: 'DELETE' }, needAuth);
}

export async function put<T>(
  path: string,
  body?: any,
  options: GetInit = {},
  needAuth = false
) {
  return request<T>(
    path,
    { ...options, method: 'PUT', body: JSON.stringify(body ?? {}) },
    needAuth
  );
}