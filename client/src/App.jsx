import { AuthProvider } from "./context";
import { AppRouter } from "./router/AppRouter";

const App = () => {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  );
};

export default App;
