const [plants, setPlants] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
fetchPlants();
}, []);

const fetchPlants = async () => {
try {
const res = await axios.get("/api/plants");
setPlants(res.data.data);
} catch (err) {
console.error(err);
} finally {
setLoading(false);
}
};

{loading ? (
<p>Loading...</p>
) : (
<h2>Total Plants: {plants.length}</h2>
)}