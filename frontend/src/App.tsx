import { Routes, Route } from "react-router-dom";

import Login from "./features/auth/Login";
import Signup from "./features/auth/Signup";
import Home from "./features/dashboard/Home";
import Income from "./features/income/Income";
import Expense from "./features/expense/Expense";
import AuthWrapper from "./features/auth/AuthWrapper";
import RequireAuth from "./features/auth/RequireAuth";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <AuthWrapper>
      <Routes>
        <Route path="/" element={<RequireAuth />}>
          <Route index element={<Home />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expense" element={<Expense />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
        }}
      />
    </AuthWrapper>
  );
};

export default App;
