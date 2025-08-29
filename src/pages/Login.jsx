import React, { useEffect, useState } from "react";
import { Form, Link, useActionData } from "react-router-dom";
import FormInput from "../components/FormInput";
import { useLogin } from "../hooks/useLogin";
import { fromError } from "../components/ErrorId";
import "../index.css";

export async function action({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  return data;
}

function Login() {
  const [error, setError] = useState(null);
  const { login } = useLogin();
  const user = useActionData();

  useEffect(() => {
    if (!user) return;

    if (user.email?.trim() && user.password?.trim()) {
      login(user.email, user.password);
      setError(null);
    } else {
      setError("Please enter both email and password");
    }
  }, [user, login]);
  
  return (
    <div className="container auth">
      <h1 className="title">Login</h1>

      <Form method="post" className="auth-form">
        <FormInput type="email" label="Email" name="email" required />
        <FormInput type="password" label="Password" name="password" required />
        <button type="submit" className="btn primary">
          Login
        </button>
      </Form>

      {error && <p className="error">{error}</p>}

      <p className="switch">
        Dont have an account?{" "}
        <Link className="link" to="/register">
          Register
        </Link>
      </p>
    </div>
  );
}

export default Login;
