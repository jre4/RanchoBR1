import React, { useEffect, useState } from "react";

export default function App() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://rancho-api.onrender.com/tokens")
      .then((res) => res.json())
      .then((data) => {
        setTokens(data.tokens || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar tokens:", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-900 p-6">
      <h1 className="text-4xl font-bold mb-8">RanchoBR 🐂</h1>
      {loading ? (
        <p className="text-gray-500">Carregando tokens...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-2 border-b">Nome</th>
                <th className="text-left px-4 py-2 border-b">Símbolo</th>
                <th className="text-left px-4 py-2 border-b">Preço</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">{token.name}</td>
                  <td className="px-4 py-2 border-b">{token.symbol}</td>
                  <td className="px-4 py-2 border-b">US${token.price.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}