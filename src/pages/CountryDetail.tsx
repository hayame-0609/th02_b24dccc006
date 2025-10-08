import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

interface CountryDetailData {
  name: { common: string };
  flags: { png: string };
  population: number;
  region: string;
  capital?: string[];
  subregion?: string;
}

const CountryDetail = () => {
  const { name } = useParams();
  const [country, setCountry] = useState<CountryDetailData | null>(null);

  useEffect(() => {
    axios
      .get(`https://restcountries.com/v3.1/name/${name}`)
      .then((res) => setCountry(res.data[0]))
      .catch((err) => console.error(err));
  }, [name]);

  if (!country) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>{country.name.common}</h2>
      <img src={country.flags.png} alt="flag" width={150} />
      <p>Dân số: {country.population.toLocaleString()}</p>
      <p>Khu vực: {country.region}</p>
      <p>Thủ đô: {country.capital?.join(", ")}</p>
      <p>Tiểu vùng: {country.subregion}</p>
    </div>
  );
};

export default CountryDetail;
