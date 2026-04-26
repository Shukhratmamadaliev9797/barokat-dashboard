export function resolveSuppliersPath(pathname: string) {
  return pathname.startsWith('/main-warehouse')
    ? '/main-warehouse/suppliers'
    : '/suppliers';
}
