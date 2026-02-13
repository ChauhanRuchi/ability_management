'use client';

import { useRouter } from 'next/navigation';

interface Props {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = 'No Pokemon Yet!',
  description = 'Please submit a pokemon!',
}: Props) {
  const router = useRouter();

  const handleRedirect = () => {
    router.push('/create-pok'); 
  };

  return (
    <div className="border border-dashed border-pink-300 rounded-2xl p-10 text-center">
      <h2 className="text-2xl font-bold mb-4">
        {title}
      </h2>

      <div className="border border-dashed rounded-xl p-10 w-60 mx-auto">
        <p
          onClick={handleRedirect}
          className="text-blue-600 cursor-pointer hover:underline"
        >
          {description}
        </p>
      </div>

      <div className="mt-6 text-sm text-gray-400">
        <div className="flex justify-center gap-8 font-semibold">
          <span>Ability</span>
          <span>Type</span>
          <span>Damage</span>
        </div>
        <div className="mt-2">- &nbsp;&nbsp;&nbsp; - &nbsp;&nbsp;&nbsp; -</div>
      </div>
    </div>
  );
}
