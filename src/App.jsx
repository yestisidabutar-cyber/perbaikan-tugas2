import React, { useEffect, useState } from "react";

function App() {
  // State untuk menyimpan data user dari API
  const [users, setUsers] = useState([]);

  // Gunakan useEffect untuk mengambil data saat pertama kali halaman dimuat
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Terjadi kesalahan:", error));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Daftar Pengguna</h1>

      {users.length > 0 ? (
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "100%",
            textAlign: "left",
          }}
        >
          <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Kota</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Sedang memuat data...</p>
      )}
    </div>
  );
}

export default App;
