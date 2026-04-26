async function readApiErrorMessage(
  response: Response,
  fallback: string,
): Promise<string> {
  const data = await response.json().catch(() => null);
  if (Array.isArray(data?.message)) return data.message.join(', ');
  if (typeof data?.message === 'string' && data.message.trim()) {
    return data.message.trim();
  }
  if (typeof data?.error === 'string' && data.error.trim()) {
    return data.error.trim();
  }
  return fallback;
}

async function XtUser(response: Response, fallback: string): Promise<string> {
  if (response.status >= 500) {
    await response.json().catch(() => null);
    return fallback;
  }
  return readApiErrorMessage(response, fallback);
}

export { XtUser };

