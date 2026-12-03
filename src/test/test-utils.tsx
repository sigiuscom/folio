import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { LanguageProvider } from '../contexts/LanguageContext';

export const renderWithProvider = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) =>
  render(ui, {
    wrapper: ({ children }: { children?: React.ReactNode }) =>
      React.createElement(LanguageProvider, null, children),
    ...options,
  });
