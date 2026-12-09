function StatCard({ title, value, description }) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
                {title}
            </p>

            <h3 className="mt-3 text-3xl font-bold text-slate-800">
                {value}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
                {description}
            </p>
        </div>
    );
}

export default StatCard;