import { Link } from "react-router";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../firebase.init";
import { useRef, useState } from "react";
import { FaEyeSlash } from "react-icons/fa";
import { IoIosEye } from "react-icons/io";

const Login = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [sussesMsg, setSussesMsg] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef();
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    setErrorMessage("");
    setSussesMsg(false);
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result);
        if (!result.user.emailVerified) {
          alert("Please verify your email address before login");
        } else {
          setSussesMsg(true);
        }
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  const handleResetPassword = () => {
    console.log(emailRef.current.value);
    const email = emailRef.current.value;
    setErrorMessage("");
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("Check your email and reset your password!!");
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  return (
    <div>
      <h3 className="text-4xl text-center py-6">Login and Join With Us</h3>
      <div className="hero bg-base-200">
        <div className="hero-content">
          <div className="card bg-base-100 w-100 shrink-0 shadow-2xl">
            <form onSubmit={handleLogin}>
              <div className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
                    ref={emailRef}
                    className="input"
                    placeholder="Email"
                  />
                  <label className="label">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="input"
                      placeholder="Password"
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-base btn-bg-white absolute top-3 right-9 p-0 py-0 cursor-pointer"
                    >
                      {showPassword ? (
                        <FaEyeSlash></FaEyeSlash>
                      ) : (
                        <IoIosEye></IoIosEye>
                      )}
                    </span>
                  </div>
                  <div>
                    <span
                      onClick={handleResetPassword}
                      className="link link-hover cursor-pointer text-base"
                    >
                      Forgot password?
                    </span>
                  </div>
                  <button className="btn btn-neutral mt-4">Login</button>
                </fieldset>
                {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                {sussesMsg && (
                  <p className="text-blue-500">Login Successfully</p>
                )}

                <p>
                  You don't have an account?
                  <Link to="/register" className="text-blue-500 pl-2">
                    Register
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
