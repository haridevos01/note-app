import api from "../services/api.js";

const Register  = () =>{
    const register = async() =>{
        await api.post("/auth/register",{
            name:"John",
            email:"john3@gmail.com",
            password:"123456"
        });

        alert("Registered");
    };

    return <button onClick={register}>Register</button>
};

export default Register;