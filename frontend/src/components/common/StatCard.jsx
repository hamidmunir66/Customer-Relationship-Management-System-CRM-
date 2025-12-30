export default function StatCard({ title, value }) {
  return (
    <>
      <div className="bg-linear-to-r from-indigo-700 to-teal-500 p-5 rounded-xl">
        <p className="text-slate-400">{title}</p>
        <h3 className="text-3xl font-bold">{value}</h3>
      </div>
    </>
  );
}
