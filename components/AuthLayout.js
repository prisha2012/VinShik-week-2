export default function AuthLayout({ title, description, children, compact = false }) {
  return (
    <div className={`flex flex-col justify-center px-6 ${compact ? "py-4" : "py-8"} lg:px-8 bg-gray-50`}>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className={`${compact ? "mt-2" : "mt-6"} text-center text-2xl font-bold tracking-tight text-gray-900`}>
          {title}
        </h2>
        {description && (
          <p className={`${compact ? "mt-1" : "mt-2"} text-center text-sm text-gray-600`}>{description}</p>
        )}
      </div>
      <div className={`${compact ? "mt-4" : "mt-8"} sm:mx-auto sm:w-full sm:max-w-md`}>
        <div className={`bg-white ${compact ? "py-6" : "py-8"} px-6 shadow rounded-lg sm:px-10`}>
          {children}
        </div>
      </div>
    </div>
  );
}
