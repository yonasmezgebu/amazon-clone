import React, { useState, useContext, useEffect } from "react";
import classes from "./SignUp.module.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/amalogo.png";
import { auth } from "../../Utility/Firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { DataContext } from "../../components/DataProvider/DataProvider";
import { type } from "../../Utility/action.type";
import { ClipLoader } from "react-spinners";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState({
    signIn: false,
    signUp: false,
  });

  const [{ user }, dispatch] = useContext(DataContext);
  const navigate = useNavigate();
  const navStateData = useLocation();

  // Keep user logged in across refresh
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      dispatch({ type: type.SET_USER, user: currentUser });
    });
    return () => unsubscribe();
  }, [dispatch]);

  const AuthHandler = async (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.name;

    if (action === "signin") {
      setLoading({ ...loading, signIn: true });
      signInWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
          dispatch({
            type: type.SET_USER,
            user: userInfo.user,
          });
          setLoading({ ...loading, signIn: false });
          navigate(navStateData?.state?.redirect || "/");
        })
        .catch((err) => {
          setError(err.message);
          setLoading({ ...loading, signIn: false });
        });
    } else if (action === "signup") {
      setLoading({ ...loading, signUp: true });
      createUserWithEmailAndPassword(auth, email, password)
        .then((userInfo) => {
          dispatch({
            type: type.SET_USER,
            user: userInfo.user, // ✅ fixed typo
          });
          setLoading({ ...loading, signUp: false });
          navigate(navStateData?.state?.redirect || "/");
        })
        .catch((err) => {
          setError(err.message);
          setLoading({ ...loading, signUp: false });
        });
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch({ type: type.SET_USER, user: null });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={classes.login}>
      <div>
        <Link to="/">
          <img src={logo} alt="amazonlogo" />
        </Link>
      </div>

      <div className={classes.login__container}>
        {!user ? (
          <>
            <h1>Sign In</h1>
            {navStateData?.state?.msg && (
              <small
                style={{
                  padding: "5px",
                  textAlign: "center",
                  color: "red",
                  fontWeight: "bold",
                }}
              >
                {navStateData.state.msg}
              </small>
            )}

            <form onSubmit={AuthHandler}>
              <div>
                <label htmlFor="email">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  id="email"
                />
              </div>

              <div>
                <label htmlFor="password">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  id="password"
                />
              </div>

              <button
                type="submit"
                name="signin"
                className={classes.login__signinbutton}
              >
                {loading.signIn ? <ClipLoader size={20} /> : "Sign In"}
              </button>
              <button
                type="submit"
                name="signup"
                className={classes.login__registration}
              >
                {loading.signUp ? <ClipLoader size={20} /> : "Create Your Amazon Account"}
              </button>
            </form>

            {error && <p className={classes.error}>{error}</p>}
          </>
        ) : (
          <div className={classes.lastbtn}>
            <h2>Welcome, {user.email}</h2>
            <button onClick={handleLogout} className={classes.login__signinbutton}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Auth;
