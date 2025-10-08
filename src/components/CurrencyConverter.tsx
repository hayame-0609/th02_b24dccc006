import axios from "axios";
import { useState, useEffect } from "react";

interface CurrencyData {
  base_code: string;
  rates: Record<string, number>;
  result?: string;
  error_type?: string;
}

const CurrencyConverter = () => {
  const [base, setBase] = useState("USD");
  const [data, setData] = useState<CurrencyData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    setData(null);

    axios
      .get(`https://open.er-api.com/v6/latest/${base}`)
      .then((res) => {
        if (res.data.result === "error") {
          setError("❌ Mã tiền tệ không hợp lệ hoặc API lỗi!");
        } else {
          setData(res.data);
        }
      })
      .catch(() => setError("❌ Không thể lấy dữ liệu từ API."));
  }, [base]);

  return (
    <div>
      <h2>💱 Quy đổi tỉ giá tiền tệ</h2>
      <input
        value={base}
        onChange={(e) => setBase(e.target.value.toUpperCase())}
        placeholder="Nhập mã tiền tệ (VD: USD)"
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && data.rates && (
        <ul>
          {Object.entries(data.rates)
            .slice(0, 10)
            .map(([currency, rate]) => (
              <li key={currency}>
                1 {data.base_code} = {rate} {currency}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
};

export default CurrencyConverter;
