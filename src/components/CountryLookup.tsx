import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Country {
  name: { common: string };
  flags: { png: string };
  population: number;
  region: string;
}

const CountryLookup = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://restcountries.com/v3.1/all?fields=name,flags,population,region")
      .then((res) => setCountries(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Tra cứu quốc gia</h2>
      <input
        type="text"
        placeholder="Tìm theo tên quốc gia..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
        {filtered.map((country) => (
          <div key={country.name.common} style={{ border: "1px solid gray", padding: "10px" }}>
            <img src={country.flags.png} alt="flag" width={100} />
            <h4>{country.name.common}</h4>
            <p>Dân số: {country.population.toLocaleString()}</p>
            <p>Khu vực: {country.region}</p>
            <Link to={`/countries/${country.name.common}`}>Chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryLookup;
