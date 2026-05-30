const reactRouter = jest.requireActual('react-router');

module.exports = {
  ...reactRouter,
  BrowserRouter: ({ children }) => children,
  HashRouter: ({ children }) => children,
  Link: ({ children, to, ...rest }) =>
    jest.requireActual('react').createElement('a', { href: to, ...rest }, children),
  NavLink: ({ children, to, ...rest }) =>
    jest.requireActual('react').createElement('a', { href: to, ...rest }, children),
  MemoryRouter: reactRouter.MemoryRouter || (({ children }) => children),
  useHistory: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    goBack: jest.fn(),
    location: { pathname: '/', search: '', hash: '', state: null },
  }),
  useLocation: reactRouter.useLocation,
  useParams: reactRouter.useParams,
  useRouteMatch: () => ({ url: '/', path: '/', params: {} }),
  withRouter: (Component) => Component,
  Switch: ({ children }) => children,
  Route: ({ children }) => (typeof children === 'function' ? children({}) : children),
  Redirect: () => null,
};
