import '../sales-window.css';
import { useSalesWindowPageController } from '../hooks/use-sales-window-page-controller';
import { SalesWindowPageRender } from './sales-window-page-render';

export function SalesWindowPage() {
  const vm = useSalesWindowPageController();
  return <SalesWindowPageRender vm={vm} />;
}
