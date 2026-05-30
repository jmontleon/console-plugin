import * as React from 'react';

const ShortcutTable: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <table>
    <tbody>{children}</tbody>
  </table>
);

export default ShortcutTable;
