/**
 * AUTH INPUT — Bleu Amoure
 *
 * Premium input field for authentication forms.
 * Floating label pattern. Gold focus ring. Error state.
 * Used across login, register, forgot-password, account forms.
 */

import {useState, useId, forwardRef} from 'react';
import {Eye, EyeOff} from 'lucide-react';
import {cn} from '~/lib/utils';

export interface AuthInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  ({label, error, hint, className, type, id: propId, ...props}, ref) => {
    const generatedId              = useId();
    const id                       = propId ?? generatedId;
    const [showPassword, setShow]  = useState(false);
    const [focused, setFocused]    = useState(false);

    const isPassword = type === 'password';
    const inputType  = isPassword && showPassword ? 'text' : type;

    const hasValue =
      typeof props.value === 'string'
        ? props.value.length > 0
        : typeof props.defaultValue === 'string'
        ? props.defaultValue.length > 0
        : false;

    const isFloated = focused || hasValue;

    return (
      <div className="w-full">
        {/* Input wrapper */}
        <div className="relative">
          {/* The input */}
          <input
            ref={ref}
            id={id}
            type={inputType}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${id}-error` : hint ? `${id}-hint` : undefined
            }
            className={cn(
              // Base
              'peer w-full rounded-xl border bg-white px-4 pb-3 pt-6',
              'font-sans text-navy-900 placeholder-transparent',
              'focus:outline-none transition-all duration-300',
              // Border states
              error
                ? 'border-red-400 focus:border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]'
                : focused
                ? 'border-gold-500 shadow-[0_0_0_3px_rgba(201,168,76,0.08)]'
                : 'border-pearl hover:border-navy-900/25',
              // Password padding-right
              isPassword && 'pr-12',
              className,
            )}
            style={{fontSize: '0.9375rem'}}
            placeholder={label}
            {...props}
          />

          {/* Floating label */}
          <label
            htmlFor={id}
            className={cn(
              'absolute left-4 font-sans pointer-events-none select-none',
              'transition-all duration-200',
              isFloated
                ? 'top-2 text-[0.625rem] tracking-widest uppercase'
                : 'top-1/2 -translate-y-1/2 text-sm',
              error
                ? 'text-red-400'
                : isFloated
                ? 'text-gold-600'
                : 'text-ink-muted',
            )}
          >
            {label}
          </label>

          {/* Password toggle */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy-900 transition-colors"
            >
              {showPassword ? (
                <EyeOff size={17} strokeWidth={1.5} />
              ) : (
                <Eye size={17} strokeWidth={1.5} />
              )}
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <p
            id={`${id}-error`}
            role="alert"
            className="mt-2 font-sans text-red-500"
            style={{fontSize: '0.775rem'}}
          >
            {error}
          </p>
        )}

        {/* Hint */}
        {!error && hint && (
          <p
            id={`${id}-hint`}
            className="mt-2 font-sans text-ink-muted"
            style={{fontSize: '0.775rem'}}
          >
            {hint}
          </p>
        )}
      </div>
    );
  },
);

AuthInput.displayName = 'AuthInput';