import { RouterProvider } from "react-router-dom";
import AuthProvider from "@/context/AuthProvider";
import { ThemeProvider } from "@/context/ThemeProvider";
import { router } from "@/routes";



function App() {
  return (

      <ThemeProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </ThemeProvider>
  );
}

export default App;
