import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/customers", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        if (isMounted) setCustomers(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);
  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Customers</h2>

          <Link
            to="/add-customer"
            className="bg-indigo-700 text-white px-4 py-2 rounded-lg"
          >
            + Add Customer
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-slate-500 border-b">
              <tr>
                <th className="py-3 text-left">Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((c) => (
                <tr key={c._id} className="border-b last:border-none">
                  <td className="py-3 font-medium">{c.name}</td>
                  <td>{c.email}</td>
                  <td>
                    <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700">
                      {c.status}
                    </span>
                  </td>
                  <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}

              {customers.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-slate-400">
                    No customers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
