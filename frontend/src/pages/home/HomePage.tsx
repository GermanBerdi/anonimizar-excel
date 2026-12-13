import { type ChangeEvent, type DragEvent, useEffect, useState } from "react";

import * as services from "../../services/services";

import * as utils from "../../utils/utils";

const ALLOWED_EXTENSION = ".xls";

export const HomePage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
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

  const selectFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(ALLOWED_EXTENSION)) {
      setSelectedFile(null);
      setFileError(`El archivo debe ser ${ALLOWED_EXTENSION}`);
      return;
    }
    setSelectedFile(file);
    setFileError(null);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    selectFile(event.target.files?.[0]);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    selectFile(event.dataTransfer.files[0]);
  };

  const dropZoneColorClassName = isDragging ? "border-blue-700 bg-blue-100" : "border-blue-300 bg-blue-50";

  return (
    <main className="p-3 font-sans text-sm">
      <h1 className="mb-3 text-xl font-bold">Anonimizar extracto bancario</h1>

      <p className="mb-1 text-blue-900">Elige un archivo {ALLOWED_EXTENSION} o arrástralo a la caja.</p>
      <div className="mb-3 flex w-fit flex-col gap-3">
        <div
          className={`flex h-32 items-center justify-center rounded-lg border border-dashed ${dropZoneColorClassName}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <p className="text-blue-900">Arrastra aquí el archivo {ALLOWED_EXTENSION}</p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="bank-file" className={utils.buttons.buttonClassName}>
            Elegir archivo
          </label>
          <input id="bank-file" type="file" className="hidden" accept={ALLOWED_EXTENSION} onChange={handleFileChange} />
          <span className={`w-72 truncate ${fileError ? "text-red-700" : "text-blue-900"}`}>
            {fileError ?? selectedFile?.name ?? "Ningún archivo seleccionado"}
          </span>
          <button type="button" className={utils.buttons.buttonClassName} disabled={selectedFile === null}>
            Procesar
          </button>
          <button type="button" className={utils.buttons.buttonClassName} disabled>
            Cancelar
          </button>
          <button type="button" className={utils.buttons.buttonClassName} disabled>
            Descargar
          </button>
        </div>

        <p className="text-blue-900">
          <span className="font-bold">Estructura:</span> —
        </p>
      </div>

      <p className="text-gray-500">
        Backend: {healthMessage === null && healthError === null && "comprobando..."}
        {healthMessage !== null && <span className="text-green-800">✅ {healthMessage}</span>}
        {healthError !== null && <span className="text-red-700">❌ {healthError}</span>}
      </p>
    </main>
  );
};
