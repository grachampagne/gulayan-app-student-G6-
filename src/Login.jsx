const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
<div>
<button disabled={loading}>
{loading ? "Logging in..." : "Login"}
</button>

<a
href="/signup"
style={{
pointerEvents: loading ? "none" : "auto",
opacity: loading ? 0.5 : 1,
}}
>
Sign Up
</a>
</div>

const handleLogin = async () => {
setLoading(true);

try {
const res = await axios.post("/api/login", {
email,
password,
});

localStorage.setItem("token", res.data.token);

window.location.href = "/dashboard";
} catch (err) {
alert("Invalid login");
} finally {
setLoading(false);
}
};
