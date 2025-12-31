import api from "../services/api";

export default function Login () {

  const login = async () => {
    try {
      const res = await api.post("/auth/login", {
        email: "john3@gmail.com",
        password: "123456"
      });

      localStorage.setItem("token", res.data.token);
      alert("Logged in");

    } catch (err) {
      console.error(err.response?.data);
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return <button onClick={login}>Login</button>;
}
