/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * STRATI - Bilingual-Safe Numeric Input Component
 * Solves mobile Android / Persian keyboard digit entry (۰-۹ / ٠-٩) and allows
 * clearing the input, typing decimal points (e.g. 0.5, 12.25), and negative numbers
 * without snapping back to 0 while typing.
 */

import React, { useState, useEffect, useRef } from 'react';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/**
 * Converts Persian/Arabic numerals and decimal separators to standard English format
 */
export function normalizeNumericString(input: string): string {
  let out = input;
  for (let i = 0; i < 10; i++) {
    out = out.replace(new RegExp(PERSIAN_DIGITS[i], 'g'), String(i));
    out = out.replace(new RegExp(ARABIC_DIGITS[i], 'g'), String(i));
  }
  // Convert Persian decimal separator '٫' or ',' to '.'
  out = out.replace(/[٫,]/g, '.');
  // Keep only digits, a single leading '-', and a single '.'
  return out.replace(/[^0-9.-]/g, '');
}

interface NumericInputProps {
  value: number;
  onChange: (newValue: number) => void;
  min?: number;
  max?: number;
  step?: number | string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  title?: string;
  ariaLabel?: string;
}

export const NumericInput: React.FC<NumericInputProps> = ({
  value,
  onChange,
  min,
  max,
  placeholder,
  className = '',
  disabled = false,
  title,
  ariaLabel
}) => {
  const [rawText, setRawText] = useState<string>(() =>
    value !== undefined && value !== null && !Number.isNaN(value) ? String(value) : ''
  );
  const isFocusedRef = useRef(false);

  // Sync from external value changes when the user is NOT actively typing in this input
  useEffect(() => {
    if (!isFocusedRef.current) {
      setRawText(value !== undefined && value !== null && !Number.isNaN(value) ? String(value) : '');
    }
  }, [value]);

  const clampValue = (num: number): number => {
    let res = num;
    if (min !== undefined && res < min) res = min;
    if (max !== undefined && res > max) res = max;
    return res;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const normalized = normalizeNumericString(e.target.value);
    setRawText(normalized);

    // Allow intermediate states like '', '-', '.', '-0.', '12.' without forcing 0
    if (
      normalized === '' ||
      normalized === '-' ||
      normalized === '.' ||
      normalized === '-.' ||
      normalized.endsWith('.')
    ) {
      return;
    }

    const parsed = parseFloat(normalized);
    if (!Number.isNaN(parsed)) {
      onChange(clampValue(parsed));
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    isFocusedRef.current = true;
    // Select existing text on focus so if it's "0", typing "15" immediately replaces "0" with "15"
    const target = e.currentTarget;
    setTimeout(() => {
      try {
        target.select();
      } catch {
        // Ignore selection errors on unsupported mobile browsers
      }
    }, 10);
  };

  const handleBlur = () => {
    isFocusedRef.current = false;
    const normalized = normalizeNumericString(rawText.trim());
    const parsed = parseFloat(normalized);
    if (Number.isNaN(parsed)) {
      const fallback = min !== undefined ? Math.max(min, 0) : 0;
      onChange(fallback);
      setRawText(String(fallback));
    } else {
      const finalVal = clampValue(Number(parsed.toFixed(4)));
      onChange(finalVal);
      setRawText(String(finalVal));
    }
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      dir="ltr"
      disabled={disabled}
      value={rawText}
      placeholder={placeholder}
      title={title}
      aria-label={ariaLabel}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={className}
    />
  );
};
