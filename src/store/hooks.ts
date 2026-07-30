import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "./index";

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/** Derived cart selectors. */
export const useCartCount = () =>
  useAppSelector((s) => s.cart.lines.reduce((n, l) => n + l.qty, 0));

export const useCartTotal = () =>
  useAppSelector((s) =>
    s.cart.lines.reduce((sum, l) => sum + l.product.price * l.qty, 0),
  );
