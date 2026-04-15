# 🌐 Proxy Reverso com Nginx

Projeto simples demonstrando o uso de **proxy reverso com Nginx**, integrando frontend e backend.

## Estrutura

* Frontend → porta 5173
* Backend → porta 4000
* Nginx → porta 80

## Como rodar

### Backend

```bash
cd backend
npm install
node server.cjs
```

### Frontend

```bash
cd frontend/frontend
npm install
npm run dev -- --host
```

### Nginx

Editar:

```bash
sudo nano /etc/nginx/sites-available/default
```

Config:

```nginx
server {
    listen 80;

    location / {
        proxy_pass http://127.0.0.1:5173;
    }

    location /api {
        proxy_pass http://127.0.0.1:4000;
    }
}
```

Reiniciar:

```bash
sudo service nginx restart
```

## Resultado

Acessar `http://localhost` → frontend funcionando + backend integrado.
