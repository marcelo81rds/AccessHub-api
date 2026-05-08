# AccessHub-api

API REST desenvolvida com TypeScript e Express para sistemas de controle de acesso inteligente.

---

# Tecnologias

- Node.js
- Express
- TypeScript
- tsx
- Docker
- Docker Compose

---

# Objetivo

A AccessHub-api tem como objetivo gerenciar autenticação e autorização de acesso em ambientes físicos e digitais, podendo integrar:

- catracas
- RFID
- biometria
- QR Code
- controle de entrada e saída
- dispositivos IoT
- automação de acesso

---

# Funcionalidades Futuras

- autenticação JWT
- controle de permissões
- logs de acesso
- integração MQTT
- comunicação em tempo real
- dashboard de monitoramento
- reconhecimento facial
- multi-tenant
- controle por horários e setores

---

# Estrutura do Projeto

```txt
ACCESSHUB-API/
 ├── lib/
 ├── src/
 │    └── index.ts
 ├── Dockerfile
 ├── docker-compose.yml
 ├── .dockerignore
 ├── package.json
 ├── tsconfig.json
 └── README.md
```

---

# Scripts

## Desenvolvimento Local

```bash
npm run dev
```

---

## Build TypeScript

```bash
npm run build
```

---

## Produção

```bash
npm start
```

---

# Executando com Docker

## Subir ambiente

```bash
docker compose up
```

---

## Subir com rebuild

```bash
docker compose up --build
```

---

## Executar em background

```bash
docker compose up -d
```

---

## Parar containers

```bash
docker compose down
```

---

## Visualizar logs

```bash
docker compose logs -f
```

---

# Como funciona o ambiente Docker

O projeto utiliza Docker para criar um ambiente isolado contendo:

- Node.js
- dependências do projeto
- TypeScript
- Express
- hot reload
- execução da API

Isso garante:

- ambiente padronizado
- facilidade de deploy
- compatibilidade entre máquinas
- isolamento de dependências

---

# Porta padrão

A API roda por padrão em:

```txt
http://localhost:3000
```

---

# Roadmap

- [x] TypeScript
- [x] Express
- [x] Docker
- [x] Docker Compose
- [ ] PostgreSQL
- [ ] Prisma ORM
- [ ] JWT Authentication
- [ ] MQTT Integration
- [ ] Redis
- [ ] WebSocket
- [ ] ESP32 Integration
- [ ] Access Logs
- [ ] Role-Based Access Control

---

# Autor

Desenvolvido por marcelo81rds
