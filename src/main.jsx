import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider, createTheme, rem } from '@mantine/core';
import App from './App.jsx';

import '@mantine/core/styles.css';
import './index.css';

const theme = createTheme({
  primaryColor: 'navy',
  primaryShade: { light: 8, dark: 4 },
  colors: {
    navy: [
      '#eef3f7',
      '#dce4ec',
      '#b7c7d6',
      '#8ea7be',
      '#6b8aa9',
      '#54779a',
      '#476d93',
      '#365a7e',
      '#1B2E3D',
      '#12202B',
    ],
  },
  defaultRadius: 'sm',
  fontFamily:
    'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  fontFamilyMonospace:
    '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  headings: {
    fontFamily:
      'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontWeight: '600',
    sizes: {
      h1: { fontSize: rem(44), lineHeight: '1.1', fontWeight: '600' },
      h2: { fontSize: rem(28), lineHeight: '1.2', fontWeight: '600' },
      h3: { fontSize: rem(18), lineHeight: '1.35', fontWeight: '600' },
      h4: { fontSize: rem(15), lineHeight: '1.4', fontWeight: '600' },
    },
  },
  components: {
    Card: {
      defaultProps: { withBorder: true, shadow: 'none', radius: 'sm' },
    },
    Paper: {
      defaultProps: { withBorder: true, shadow: 'none', radius: 'sm' },
    },
    Button: {
      defaultProps: { radius: 'sm', fw: 500 },
    },
    ActionIcon: {
      defaultProps: { radius: 'sm' },
    },
    Badge: {
      defaultProps: { radius: 'sm', fw: 500 },
    },
    TextInput: {
      defaultProps: { radius: 'sm' },
    },
    Textarea: {
      defaultProps: { radius: 'sm' },
    },
    Select: {
      defaultProps: { radius: 'sm' },
    },
    NumberInput: {
      defaultProps: { radius: 'sm' },
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="light">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MantineProvider>
  </React.StrictMode>
);
