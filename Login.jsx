import React, { useState } from "react";

export default function Login() {
const [loading, setLoading] = useState(false);
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const login = async () => {
setLoading(true);

await fetch("/api/login", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ email, password }),
});

setLoading(false);
};

return (
<div>
<input disabled={loading} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
<input disabled={loading} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />

<button onClick={login} disabled={loading}>
{loading ? "Logging in... ⏳" : "Login"}
</button>

<a className={loading ? "pointer-events-none opacity-50" : ""}>
Sign up
</a>
</div>
);
}