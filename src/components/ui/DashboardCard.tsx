type DashboardCardProps = {
  title: string;
  description: string;
  icon: string;
};

export default function DashboardCard({
  title,
  description,
  icon,
}: DashboardCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md hover:shadow-lg transition-shadow">
      <h2 className="text-xl font-semibold mb-3">
        {icon} {title}
      </h2>

      <p className="text-gray-600">{description}</p>
    </div>
  );
}