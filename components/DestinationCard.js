import Image from "next/image";

export default function DestinationCard({ destination }) {
  const { name, country, image, description, price } = destination;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-sand-100 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
          {country}
        </p>
        <p className="mt-3 flex-1 text-sm text-gray-600">{description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-gray-500">Starting from</span>
          <span className="text-base font-bold text-brand-700">
            ₹{price.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </article>
  );
}
