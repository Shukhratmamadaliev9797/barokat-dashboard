declare module 'main-warehouse/RemoteApp' {
  const MainWarehouseApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default MainWarehouseApp;
}

declare module 'clients/RemoteApp' {
  const ClientsApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default ClientsApp;
}

declare module 'suppliers/RemoteApp' {
  const SuppliersApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default SuppliersApp;
}

declare module 'workers/RemoteApp' {
  const WorkersApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default WorkersApp;
}

declare module 'branches/RemoteApp' {
  const BranchesApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default BranchesApp;
}

declare module 'pos/RemoteApp' {
  const PosApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default PosApp;
}

declare module 'branch-pos/RemoteApp' {
  const BranchPosApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default BranchPosApp;
}

declare module 'branch-movements/RemoteApp' {
  const BranchMovementsApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default BranchMovementsApp;
}

declare module 'branch-inventory/RemoteApp' {
  const BranchInventoryApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default BranchInventoryApp;
}

declare module 'branch-inspection/RemoteApp' {
  const BranchInspectionApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default BranchInspectionApp;
}

declare module 'online-shop/RemoteApp' {
  const OnlineShopApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default OnlineShopApp;
}

declare module 'inspection/RemoteApp' {
  const InspectionApp: (props: { [key: string]: unknown }) => JSX.Element;
  export default InspectionApp;
}
