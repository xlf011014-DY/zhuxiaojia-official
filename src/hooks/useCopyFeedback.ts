import { useCallback, useEffect, useRef, useState } from 'react';
import { copyText } from '../utils/clipboard';

export interface CopyFeedbackState {
  key: string;
  status: 'success' | 'error';
  message: string;
}

export function useCopyFeedback() {
  const [state, setState] = useState<CopyFeedbackState | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(
    async (key: string, text: string, successMessage: string) => {
      const succeeded = await copyText(text);
      setState({
        key,
        status: succeeded ? 'success' : 'error',
        message: succeeded
          ? successMessage
          : '复制没有成功，请长按号码手动复制。',
      });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setState(null), 2800);
      return succeeded;
    },
    [],
  );

  return { state, copy };
}
