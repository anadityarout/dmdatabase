import { createContext } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';

export interface ModalState {
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  placeholder?: string;
  isDisabled?: boolean;
  onCancel?: () => void;
  onConfirm?: (value?: string) => void;
}

export interface DragState {
  component: ReactNode;
}

export interface AppContextValue {
  modal?: ModalState;
  setModal: Dispatch<SetStateAction<ModalState | undefined>>;
  page: string;
  setPage: Dispatch<SetStateAction<string>>;
  dragging?: DragState;
  setDragging: Dispatch<SetStateAction<DragState | undefined>>;
  currentState?: unknown;
  setCurrentState: Dispatch<SetStateAction<unknown>>;
  editing: boolean;
  setEditing: Dispatch<SetStateAction<boolean>>;
  saveToCloud?: (() => void) | undefined;
  setSaveToCloud: Dispatch<SetStateAction<(() => void) | undefined>>;
}

export const Context = createContext<AppContextValue>({} as AppContextValue);
