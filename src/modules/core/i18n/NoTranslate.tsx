import React from 'react';

export interface NoTranslateProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
}

/**
 * Smart Technical Guard (Lapisan 3)
 * Melindungi satuan ilmiah (pH, PPM, °C, Kg, gr, LTR, PCS, Rp), path URL,
 * kode dokumen, dan username agar tidak diterjemahkan/dirusak oleh penerjemah DOM.
 */
export const NoTranslate = ({
  as: Component = 'span',
  children,
  className = '',
  ...props
}: NoTranslateProps) => {
  return (
    <Component
      translate="no"
      className={`notranslate ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
};
