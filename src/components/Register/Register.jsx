import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../firebase.init";
import { useState } from "react";
import { IoIosEye } from "react-icons/io";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [sussesMsg, setSussesMsg] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState(false);
  const handleRegistration = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const trams = e.target.trams.checked;
    setErrorMessage("");
    setVerifyMsg(false);
    setSussesMsg(false);

    if (!trams) {
      setErrorMessage("Please Accept the trams and conditions");
      return;
    }

    // Password Validate
    const validPassword = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/;
    if (validPassword.test(password) === false) {
      setErrorMessage(
        "Password must be at least 8 characters long and include at least one uppercase, one lowercase letter, and one number."
      );
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result);
        // Verify Email
        sendEmailVerification(auth.currentUser).then(() => {
          setSussesMsg(true);
          setVerifyMsg(true);
        });
        const profile = {
          displayName: name,
          photoURL: photo,
        };
        updateProfile(auth.currentUser, profile)
          .then(() => {
            console.log("User Update");
          })
          .catch((error) => {
            console.log(error);
          });
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };
  return (
    <div>
      <h1 className="text-4xl text-center py-6">Register Now</h1>
      <div className="hero bg-base-200">
        <div className="hero-content">
          <div className="card bg-base-100 w-100 shrink-0 shadow-2xl">
            <form onSubmit={handleRegistration}>
              <div className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="input"
                    placeholder="Your Name"
                  />
                  <label className="label">Photo Url</label>
                  <input
                    type="text"
                    name="photo"
                    className="input"
                    placeholder="Type your Photo Url"
                  />
                  <label className="label">Email</label>
                  <input
                    type="email"
                    name="email"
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
                      onClick={() => {
                        setShowPassword(!showPassword);
                      }}
                      className="text-base btn-bg-white absolute top-3 right-9 p-0 py-0 cursor-pointer"
                    >
                      {showPassword ? (
                        <FaEyeSlash></FaEyeSlash>
                      ) : (
                        <IoIosEye></IoIosEye>
                      )}
                    </span>
                  </div>
                  <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-64 border">
                    <label className="label">
                      <input
                        type="checkbox"
                        name="trams"
                        className="checkbox"
                      />
                      Accept Trams and Conditions
                    </label>
                  </fieldset>
                  <button className="btn btn-neutral mt-4">Register</button>
                </fieldset>
                {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                {sussesMsg && (
                  <p className="text-green-500">Registration Successfully</p>
                )}
                {verifyMsg && (
                  <p className="text-green-500">
                    Please Check the email and verify before login
                  </p>
                )}
                <p>
                  You have already an account?{" "}
                  <Link to="/login" className="text-blue-500 pl-2">
                    Login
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

export default Register;
