export const useSelector = jest.fn((selector) => selector({}));
export const useDispatch = jest.fn(() => jest.fn());
export const Provider = ({ children }) => children;
export const connect = () => (component) => component;
