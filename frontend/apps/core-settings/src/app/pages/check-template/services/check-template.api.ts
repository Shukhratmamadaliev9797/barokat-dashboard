import type { ReceiptTemplate, ReceiptTemplateSavePayload } from '../types';

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function coreSettingsApiBase() {
  return (
    import.meta.env.VITE_CORE_SETTINGS_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

async function readJson<T>(response: Response): Promise<T | null> {
  return response.json().catch(() => null);
}

async function requestReceiptTemplate(
  method: 'GET' | 'PUT',
  payload?: ReceiptTemplateSavePayload,
): Promise<ReceiptTemplate | null> {
  const options: RequestInit = {
    method,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(payload ? { 'Content-Type': 'application/json' } : {}),
    },
    ...(payload ? { body: JSON.stringify(payload) } : {}),
  };

  const path = '/pos/receipt-template';
  const gatewayResponse = await fetch(`${gatewayApiBase()}${path}`, options);

  if (gatewayResponse.ok) {
    return readJson<ReceiptTemplate>(gatewayResponse);
  }

  if (gatewayResponse.status !== 404) {
    return null;
  }

  const directResponse = await fetch(`${coreSettingsApiBase()}${path}`, options);

  if (!directResponse.ok) {
    return null;
  }

  return readJson<ReceiptTemplate>(directResponse);
}

export async function loadReceiptTemplate() {
  return requestReceiptTemplate('GET');
}

export async function saveReceiptTemplate(payload: ReceiptTemplateSavePayload) {
  return requestReceiptTemplate('PUT', payload);
}
