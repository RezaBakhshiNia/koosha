/**
 * RTL (Right-to-Left) Helper Utilities
 * Provides utilities for RTL-aware layout, styling, and behavior
 */

/**
 * Convert Persian numerals to English or vice versa
 */
export const convertPersianNumbers = (input: string, toEnglish = true): string => {
  const persianNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  if (toEnglish) {
    return input.replace(/[۰-۹]/g, (digit) => englishNumbers[persianNumbers.indexOf(digit)]);
  } else {
    return input.replace(/[0-9]/g, (digit) => persianNumbers[parseInt(digit)]);
  }
};

/**
 * Format currency in RTL-aware Persian format
 */
export const formatCurrencyPersian = (amount: number, currency = 'تومان'): string => {
  const formatted = amount.toLocaleString('fa-IR');
  return `${formatted} ${currency}`;
};

/**
 * Get RTL-aware margin classes
 * In RTL, ml becomes mr and vice versa
 */
export const getRTLMargin = (
  direction: 'left' | 'right',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
): string => {
  const marginMap: Record<string, Record<string, string>> = {
    left: {
      xs: 'mr-1',
      sm: 'mr-2',
      md: 'mr-4',
      lg: 'mr-6',
      xl: 'mr-8',
      '2xl': 'mr-10',
      '3xl': 'mr-12',
      '4xl': 'mr-16',
    },
    right: {
      xs: 'ml-1',
      sm: 'ml-2',
      md: 'ml-4',
      lg: 'ml-6',
      xl: 'ml-8',
      '2xl': 'ml-10',
      '3xl': 'ml-12',
      '4xl': 'ml-16',
    },
  };

  return marginMap[direction][size];
};

/**
 * Get RTL-aware padding classes
 * In RTL, pl becomes pr and vice versa
 */
export const getRTLPadding = (
  direction: 'left' | 'right',
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
): string => {
  const paddingMap: Record<string, Record<string, string>> = {
    left: {
      xs: 'pr-1',
      sm: 'pr-2',
      md: 'pr-4',
      lg: 'pr-6',
      xl: 'pr-8',
      '2xl': 'pr-10',
      '3xl': 'pr-12',
      '4xl': 'pr-16',
    },
    right: {
      xs: 'pl-1',
      sm: 'pl-2',
      md: 'pl-4',
      lg: 'pl-6',
      xl: 'pl-8',
      '2xl': 'pl-10',
      '3xl': 'pl-12',
      '4xl': 'pl-16',
    },
  };

  return paddingMap[direction][size];
};

/**
 * Check if text contains Persian characters
 */
export const hasPersianCharacters = (text: string): boolean => {
  const persianRegex = /[\u0600-\u06FF]/;
  return persianRegex.test(text);
};

/**
 * Format date in Jalali (Persian) calendar
 * Note: This is a placeholder - you might want to use a library like date-fns-jalali
 */
export const formatJalaliDate = (date: Date): string => {
  // Placeholder: In production, use a proper Jalali calendar library
  return date.toLocaleDateString('fa-IR');
};

/**
 * Get mirrored icon class for RTL
 * Some icons need to be mirrored in RTL context
 */
export const getMirroredIconClass = (iconName: string): string => {
  const mirroredIcons = [
    'chevron-right',
    'chevron-left',
    'arrow-right',
    'arrow-left',
    'angle-right',
    'angle-left',
  ];

  if (mirroredIcons.includes(iconName)) {
    return 'scale-x-[-1]';
  }

  return '';
};

/**
 * Determine text alignment based on content
 * If content is mostly Persian, align right; otherwise left
 */
export const getTextAlignment = (text: string): 'rtl' | 'ltr' => {
  const persianCount = (text.match(/[\u0600-\u06FF]/g) || []).length;
  const englishCount = (text.match(/[a-zA-Z0-9]/g) || []).length;

  return persianCount > englishCount ? 'rtl' : 'ltr';
};

/**
 * Apply RTL-safe flexbox direction
 */
export const getRTLFlexDirection = (
  direction: 'row' | 'column' | 'row-reverse' | 'column-reverse'
): string => {
  // In RTL, row becomes row-reverse and vice versa
  const directionMap: Record<string, string> = {
    'row': 'flex-row-reverse',
    'row-reverse': 'flex-row',
    'column': 'flex-col',
    'column-reverse': 'flex-col-reverse',
  };

  return directionMap[direction] || direction;
};

/**
 * Format phone number in Persian format
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 10) {
    return `۰${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  return phone;
};
