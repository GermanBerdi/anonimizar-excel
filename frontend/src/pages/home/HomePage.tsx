import { useEffect, useState } from "react";

import * as services from "../../services/services";

export const HomePage = () => {
  const [healthMessage, setHealthMessage] = useState<string | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const health = await services.health.get();
        setHealthMessage(health.message);
      } catch (error) {
        setHealthError(error instanceof Error ? error.message : String(error));
      }
    };
    checkHealth();
  }, []);

  return (
    <main className="mx-auto max-w-2xl p-8 font-sans">
      <h1 className="mb-6 text-2xl font-bold text-blue-900">Hola desde Anonimizar Excel</h1>
      <div className="rounded-md border border-blue-300 bg-blue-50 p-4">
        <p className="font-bold">Estado del backend</p>
        {healthMessage === null && healthError === null && <p>Comprobando...</p>}
        {healthMessage !== null && <p className="text-green-800">✅ {healthMessage}</p>}
        {healthError !== null && <p className="text-red-700">❌ {healthError}</p>}
      </div>
    </main>
  );
};
