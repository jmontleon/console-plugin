import * as React from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const DndProviderWithChildren = DndProvider as React.FC<
  React.ComponentProps<typeof DndProvider> & { children: React.ReactNode }
>;

const withDragDropContext =
  <TProps extends {}>(
    Component: React.ComponentClass<TProps> | React.FC<TProps>,
  ) =>
  (props: TProps) => {
    return (
      <DndProviderWithChildren backend={HTML5Backend} context={window}>
        <Component {...props} />
      </DndProviderWithChildren>
    );
  };

export default withDragDropContext;
