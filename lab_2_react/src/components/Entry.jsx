function Entry({ title, details }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-300">{title}</h3>
<p className="mt-1 text-slate-500 dark:text-slate-400">{details}</p>
    </div>
  );
}

export default Entry;