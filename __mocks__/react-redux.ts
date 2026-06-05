export const useDispatch = jest.fn(() => jest.fn());
export const useSelector = jest.fn();
export const Provider = ({ children }) => children;
export const connect =
  () => (component: any) =>
    component;
