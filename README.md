# Anonimizar Excel

[Leer en español](LEEME.md)

Web app that anonymizes bank statement Excel files: you pick a `.xls` downloaded from your bank, click "Anonimizar" and download a copy where sensitive data (ID numbers, account numbers, IBAN/CBU, card numbers and similar) is masked. The anonymized copy can then be shared, for example with an AI assistant, to ask questions about the transactions without exposing personal data.

## Status

Early stage: project skeleton only. Nothing is implemented yet.

## Structure

- `backend/`: API (Node.js, Express, TypeScript)
- `frontend/`: web interface (React, Vite, Tailwind CSS, TypeScript)

Run every `npm` command from inside `backend/` or `frontend/`.

## Privacy

Real bank files must never be committed. Keep them in `excels/`, which is git-ignored.
