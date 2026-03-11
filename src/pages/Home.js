import React, { useState, useEffect } from "react";

import "./Home.css";

const Home = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");

  const [infoBar, setInfoBar] = useState(false);
  const [infoMessage, setInfoMessage] = useState("");
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [jobs,setjob]=useState([])
  
  const [Loginmegappli,setLoginmegappli]=useState("")
  // ✅ Keep user logged in after refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) {
      setIsLoggedIn(true);
      setUsername(storedUser);
    }
    fetchjobs();
  }, []);

  // =========================
  // Handle Input Changes
  // =========================

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // LOGIN
  // =========================

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3500/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials:"include",
        body: JSON.stringify(loginData),
      });

      const data = await response.json();

      if (!data.success) {
        setLoginError(data.message);
      } else {
        setIsLoggedIn(true);
        setUsername(data.name);
        localStorage.setItem("username", data.name);
        localStorage.setItem("email", loginData.email);
        setInfoBar(true);
        setInfoMessage(data.message);

        setShowLogin(false);
        setLoginData({ email: "", password: "" });
        setLoginError("");
      }
    } catch (error) {
      alert("Something went wrong during login");
    }
  };

  // =========================
  // REGISTER
  // =========================

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3500/reg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },credentials:"include",
        body: JSON.stringify(registerData),
      });

      const data = await response.json();

      if (!data.success) {
        setRegisterError(data.message);
      } else {
        setIsLoggedIn(true);
        setUsername(data.name);
        localStorage.setItem("username", data.name);
         localStorage.setItem("email", registerData.email);
        setInfoBar(true);
        setInfoMessage(data.message);

        setShowRegister(false);
        setRegisterData({ name: "", email: "", password: "" });
        setRegisterError("");
      }
    } catch (error) {
      alert("Something went wrong during registration");
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = async () => {
  try {
    await fetch("http://localhost:3500/logout", {
      method: "POST",
      credentials: "include"
    });

    setIsLoggedIn(false);
    setUsername("");
    setInfoBar(false);
    localStorage.removeItem("username");

  } catch (error) {
    console.log("Logout error");
  }
};
  const fetchjobs=async()=>
  {
    try{
    const response=await fetch("http://localhost:3500/job-desp");
    const data=await response.json();
    setjob(data);
    }
    catch(err)
    {
      console.log("Error in fetching info")
    }
  }
  // =========================
  // UI
  // =========================
const handleappli = async (company, role, pkg) => {
  if (!isLoggedIn) {
    setLoginmegappli("Kindly Login");
    return;
  }

  const emailToSend = localStorage.getItem("email");

  if (!emailToSend) {
    alert("Email missing. Please login again.");
    return;
  }

  const applicationData = {
    name: company,
    role: role,
    package: pkg,
    email: emailToSend
  };

  try {
    const response = await fetch("http://localhost:3500/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(applicationData)
    });

    const data = await response.json();
    alert(data.message);

  } catch (err) {
    alert("Email failed");
  }
};
  return (
    <div className="Homepage">
      <section className="Navbar">
        <h1>JOBSEEKER</h1>

        {!isLoggedIn ? (
          <>
            <button onClick={() => setShowLogin(true)}>Login</button>
            <button onClick={() => setShowRegister(true)}>Register</button>
          </>
        ) : (
          <>
            <h1 className="greeting">Hi {username}</h1>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </section>
      {!isLoggedIn && <h3 className="infobar">{Loginmegappli}</h3>}

      {infoBar && <h3 className="infobar">{infoMessage}</h3>}

      {/* ================= LOGIN MODAL ================= */}
      {showLogin && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>

            <form onSubmit={handleLoginSubmit}>
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                value={loginData.email}
                onChange={handleLoginChange}
              />

              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                value={loginData.password}
                onChange={handleLoginChange}
              />

              <section className="information">{loginError}</section>

              <button type="submit">Submit</button>
              <button type="button" onClick={() => setShowLogin(false)}>
                Close
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= REGISTER MODAL ================= */}
      {showRegister && (
        <div className="overlay1">
          <div className="modal1">
            <h2>Register</h2>

            <form onSubmit={handleRegisterSubmit}>
              <input
                name="name"
                type="text"
                placeholder="Name"
                required
                value={registerData.name}
                onChange={handleRegisterChange}
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                value={registerData.email}
                onChange={handleRegisterChange}
              />

              <input
                name="password"
                type="password"
                placeholder="Password"
                required
                value={registerData.password}
                onChange={handleRegisterChange}
              />

              <section className="information">{registerError}</section>

              <button type="submit">Submit</button>
              <button type="button" onClick={() => setShowRegister(false)}>
                Close
              </button>
            </form>
          </div>
        </div>
      )}
     <div className="jobpost">
  {jobs.map((job, index) => (
    <div className="jobcard" key={index}>
      <h3 className="role">{job.role}</h3>

      <p className="companyname">
        <strong>{job.name}</strong>
      </p>

      <p className="qualification">
        Qualification: {job.quali}
      </p>

      <p className="address">
        📍 Address: {job.address}
      </p>

      <p className="contact">
        📞 Contact: {job.contact}
      </p>

      <h4 className="package">
        Package: {job.package}
      </h4>
     <button   className="Applybutton"  type="button" onClick={() => handleappli(job.name,job.role,job.package)}>
                Apply
              </button>
    </div>
   
  ))}
   
</div>
  
    </div>
  );
};

export default Home;