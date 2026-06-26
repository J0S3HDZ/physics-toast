export type ToastPosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right';

export type ToastTheme = 'system' | 'light' | 'dark';
export type ToastState = 'success' | 'error' | 'warning' | 'info' | 'loading' | 'action';
export type DismissReason = 'expire' | 'manual' | 'replaced';

export interface ToastCallbackPayload {
  id: number;
}

export interface ToastDismissPayload {
  id: number;
  reason: DismissReason;
}

export interface ToastOptions {
  position?: ToastPosition;
  duration?: number;
  theme?: ToastTheme;
  /** Hex color that overrides the state color for badge, title and shadow. E.g. '#f97316' */
  color?: string;
  /** Custom SVG string to replace the default state icon */
  icon?: string;
  pauseOnHover?: boolean;
  maxVisible?: number;
  role?: 'status' | 'alert';
  onShow?: (payload: ToastCallbackPayload) => void;
  onDismiss?: (payload: ToastDismissPayload) => void;
  onExpire?: (payload: ToastCallbackPayload) => void;
}

export interface ToastDefaults extends ToastOptions {
  position: ToastPosition;
  duration: number;
  theme: ToastTheme;
}

export interface PromiseMessages {
  success: string | { title: string; description?: string };
  error: string | { title: string; description?: string };
}

export interface PhysicsToastApi {
  defaults: ToastDefaults;

  /** Override global defaults for all future toasts */
  configure(opts: Partial<ToastDefaults>): void;

  success(title: string, description?: string, opts?: ToastOptions): number;
  error(title: string, description?: string, opts?: ToastOptions): number;
  warning(title: string, description?: string, opts?: ToastOptions): number;
  info(title: string, description?: string, opts?: ToastOptions): number;

  promise(
    loadingTitle: string,
    asyncFn: () => Promise<unknown>,
    messages: PromiseMessages,
    opts?: ToastOptions,
  ): number;

  action(
    title: string,
    description: string,
    buttonTitle: string,
    buttonCallback: () => void,
    opts?: ToastOptions,
  ): number;

  dismiss(id: number): void;
  dismissAll(): void;
  clear(): void;
  pause(id: number): void;
  resume(id: number): void;
}

declare const physicsToast: PhysicsToastApi;

export { physicsToast };
export default physicsToast;

declare global {
  interface Window {
    physicsToast: PhysicsToastApi;
    PhysicsToast: PhysicsToastApi;
  }
}
