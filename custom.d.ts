declare module '*.svg' {
  const content: any;
  export = content;
}

declare module 'dagre' {
  export * from '@dagrejs/dagre';
  import dagre from '@dagrejs/dagre';
  export = dagre;
}

declare module 'react-virtualized' {
  import * as React from 'react';

  interface AutoSizerProps {
    children?: (info: { width: number; height: number }) => React.ReactNode;
    disableHeight?: boolean;
    disableWidth?: boolean;
    onResize?: (info: { height: number; width: number }) => any;
  }
  export class AutoSizer extends React.Component<AutoSizerProps, {}> {}

  export class List extends React.Component<any, {}> {}

  export class WindowScroller extends React.Component<any, {}> {}

  interface CellMeasurerProps {
    cache: any;
    children?: React.ReactNode | ((info: { measure: () => void; registerChild?: (element?: Element) => void }) => React.ReactNode);
    columnIndex?: number;
    key?: any;
    parent: any;
    rowIndex: number;
    [key: string]: any;
  }
  export class CellMeasurer extends React.Component<CellMeasurerProps, {}> {}

  export class CellMeasurerCache {
    constructor(params?: {
      defaultHeight?: number;
      defaultWidth?: number;
      fixedWidth?: boolean;
      fixedHeight?: boolean;
      minHeight?: number;
      minWidth?: number;
    });
    clear(rowIndex: number, columnIndex?: number): void;
    clearAll(): void;
    getHeight(rowIndex: number, columnIndex?: number): number;
    getWidth(rowIndex: number, columnIndex?: number): number;
    has(rowIndex: number, columnIndex?: number): boolean;
    rowHeight: (params: { index: number }) => number;
    columnWidth: (params: { index: number }) => number;
  }
}

declare module 'react-measure' {
  import * as React from 'react';
  interface ContentRect {
    bounds?: { width: number; height: number; top: number; left: number };
    entry?: any;
  }
  interface MeasureProps {
    bounds?: boolean;
    onResize?: (contentRect: ContentRect) => void;
    children: (props: { measureRef: React.Ref<any> }) => React.ReactNode;
  }
  const Measure: React.FC<MeasureProps>;
  export default Measure;
}

declare module 'react-dnd' {
  export function useDrag(spec: any): any[];
  export function useDrop(spec: any): any[];
  export function DndProvider(props: any): any;
  export function DropTarget(type: any, spec: any, collect: any): any;
}

declare module 'react-dnd/lib/interfaces' {
  export type ConnectDropTarget = (elementOrNode: any) => any;
  export type DropTargetMonitor = any;
}

// jest-dom matchers used in spec files compiled by ts-loader
declare namespace jest {
  interface Matchers<R, T = {}> {
    toBeDisabled(): R;
    toHaveAttribute(attr: string, value?: any): R;
  }
}
