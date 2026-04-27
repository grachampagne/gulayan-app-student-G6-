const [records, setRecords] = useState([]);
const [loading, setLoading] = useState(false);
const [search, setSearch] = useState("");
const [pagination, setPagination] = useState({});
const [page, setPage] = useState(1);

const fetchRecords = async (page = 1, search = "") => {
setLoading(true);

try {
const res = await axios.get(
`/api/plants?page=${page}&search=${search}`
);

setRecords(res.data.data);
setPagination(res.data.meta);
setPage(page);
} catch (err) {
console.error(err);
} finally {
setLoading(false);
}
}; 

useEffect(() => {
fetchRecords();
}, []);

const handleSearch = (e) => {
const value = e.target.value;
setSearch(value);
fetchRecords(1, value);
};

<input placeholder="Search..." onChange={handleSearch} />

{loading ? (
<div>Loading records...</div>
) : (
<table>{/* table here */}</table>
)}

<div>
<button
disabled={!pagination.prev_page_url}
onClick={() => fetchRecords(page - 1, search)}

>
Prev
</button>
<span>Page {page}</span>

<button
disabled={!pagination.next_page_url}
onClick={() => fetchRecords(page + 1, search)}
>
Next
</button>
</div>
