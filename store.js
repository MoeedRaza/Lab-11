const storeHost = location.hostname === '127.0.0.1' ? '127.0.0.1' : 'localhost';
const STORE_API = `http://${storeHost}:3000`;

export async function storeRequest(path, options = {}) {
  const response = await fetch(`${STORE_API}${path}`, {
    credentials: /^\/(auth|cart|orders)(\/|$)/.test(path) ? 'include' : 'omit',
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const error = new Error(body?.error || (response.status === 429
      ? 'Too many attempts. Wait a minute and try again.'
      : `Store API returned ${response.status}`));
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) return;
  return response.json();
}

export function accountRequest(action, options) {
  return storeRequest(`/auth/${action}`, options);
}

let cartSession;
export async function addCartItem(productId, quantity) {
  cartSession ??= storeRequest('/cart').catch(error => {
    cartSession = null;
    throw error;
  });

  await cartSession;
  return storeRequest('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });
}

export function formatPrice(amount) {
  return `PKR ${amount.toLocaleString()}`;
}
