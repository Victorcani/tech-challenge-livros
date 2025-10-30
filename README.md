# Tech Challenge — Frontend de Livros (UI Deluxe)

Versão com visual aprimorado: hero, cards, busca, tabela estilizada, toasts, ícones (Bootstrap Icons) e design limpo.

## Rodando
```bash
# 1) Mock na porta 9090 (para evitar conflitos)
npx json-server --watch db.json --port 9090

# 2) Frontend
npm install
npm run dev
```
Abra o link do Vite (ex.: http://localhost:5173).

## API
O frontend aponta para `http://localhost:9090/livros` em `src/services/api.js`.
