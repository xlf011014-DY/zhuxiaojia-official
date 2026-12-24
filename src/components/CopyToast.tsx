import { Check } from '@phosphor-icons/react';
import type { CopyFeedbackState } from '../hooks/useCopyFeedback';

interface CopyToastProps {
  state: CopyFeedbackState | null;
}

/** Always-mounted live region so copy feedback is announced to assistive tech. */
export function CopyToast({ state }: CopyToastProps) {
  return (
    <div className="copy-toast-region" aria-live="polite" aria-atomic="true">
      {state ? (
        <div className={`copy-toast${state.status === 'error' ? ' copy-toast--error' : ''}`}>
          <Check size={18} weight="bold" aria-hidden="true" />
          <span>{state.message}</span>
        </div>
      ) : null}
    </div>
  );
}
