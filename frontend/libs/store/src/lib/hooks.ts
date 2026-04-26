import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from 'react-redux';
import type { Dispatch } from 'redux';

export function createTypedHooks<RootState, AppDispatch extends Dispatch>() {
  return {
    useAppDispatch: () => useDispatch<AppDispatch>(),
    useAppSelector: useSelector as TypedUseSelectorHook<RootState>,
  };
}
