'use client';

import { Button } from '@mui/material';

interface Props {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div className="border border-red-300 rounded-2xl p-10 text-center">
      <h2 className="text-2xl font-bold text-red-500 mb-6">
        Error! :(
      </h2>

      <div className="border border-dashed border-red-300 rounded-xl p-6 w-72 mx-auto">
        <p className="text-gray-600 mb-4">{message}</p>

        {onRetry && (
          <Button
            variant="contained"
            color="error"
            onClick={onRetry}
          >
            Try again
          </Button>
        )}

        <p className="text-xs mt-4 text-gray-400">
          This error was caught by the error boundary!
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
