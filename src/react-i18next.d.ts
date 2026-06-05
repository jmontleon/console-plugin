import 'react-i18next';

declare module 'react-i18next' {
  // Override TFunctionResult to be string-compatible with React nodes
  export type TFunctionResult = string;
}
