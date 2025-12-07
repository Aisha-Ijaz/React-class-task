import {useState} from "react";

export default LoginForm;

function LoginForm(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const[error, setError] = useState("");

    const handlesubmit = (e)=>{
        e.preventDefault();

        if(email.trim() === "" || password.trim() === ""){
            setError("Please fill all fields!");
            return;
        }

        setError("");
        alert("Login successfull!");
    }
    return(
        <div className="login-form">
            <h2>Login Form</h2>
            <form onSubmit={handlesubmit}>
                <input type="text"  placeholder="Enter your Email: " value={email} onChange={(e) => setEmail(e.target.value)}/> <br />
                <input type="password"  placeholder="Enter your Password: " value={password} onChange={(e) => setPassword(e.target.value)}/><br />

                <button type="submit">Login</button>
            </form>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    )
}