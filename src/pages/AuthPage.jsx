import React, { useState } from "react";
import LoginForm from "../components/Login";
import RegisterForm from "../components/Register";
import {useSelector} from "react-redux"

export default function AuthPage() {
  
    const {toggle} = useSelector((state) => state.toggle);

  return (
    < >
      {
        toggle ? <LoginForm /> : <RegisterForm />
      }
    </>
  );
}
