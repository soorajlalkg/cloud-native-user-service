# 📦 User Management API

Cloud-native User Management API built with Node.js, Express, and TypeScript. Containerized using Docker and designed for Kubernetes deployment, with LocalStack used to simulate AWS services for local development.

---

## 🎯 Purpose of This Project

This project is used to learn and practice:

- Containerization with Docker
- Local AWS simulation using LocalStack
- CI-style local workflows
- Kubernetes deployment (🚧 in progress)
- Cloud-native application structure

---

## 🧰 Tech Stack

- Node.js
- Express
- TypeScript
- Docker
- dotenv
- LocalStack
- Kubernetes (in progress 🚧)

---

## 🚀 Local Development

### Start LocalStack

```bash
docker-compose up -d
```

### Verify LocalStack

```bash
curl http://localhost:4566/_localstack/health
```

### Inspect Container

```bash
docker inspect localstack | grep IPAddress
```

---

## 📧 SES Testing

### Verify Email Identity

```bash
aws --endpoint-url=http://localhost:4566 \
  ses verify-email-identity \
  --email-address notifications@test.com
```

### List Identities

```bash
aws --endpoint-url=http://localhost:4566 \
  ses list-identities
```

### Send Test Email

```bash
aws --endpoint-url=http://localhost:4566 \
  ses send-email \
  --from "notifications@test.com" \
  --destination "ToAddresses=recipient@test.com" \
  --message "Subject={Data=Test},Body={Text={Data=Hello}}"
```

---

## 🪣 S3 Testing

### Create Bucket

```bash
aws --endpoint-url=http://localhost:4566 \
  s3api create-bucket \
  --bucket my-test-bucket
```

### List Buckets

```bash
aws --endpoint-url=http://localhost:4566 \
  s3 ls
```

---

## 🐳 Docker

### Build Docker Image

```bash
docker build -t user-management-api .
```

### Verify Docker Image

```bash
docker images
```

### Run Docker Container

```bash
docker run -p 3000:3000 --env-file .env user-management-api
```

### List Running Containers

```bash
docker ps
```

### Stop Container

```bash
docker stop <container_id>
```

---

## 🧹 Cleanup (Optional)

### Remove Stopped Containers

```bash
docker container prune
```

### Remove Docker Image

```bash
docker rmi user-management-api
```

## 🌐 Host IP (For External DB Connections)

If PostgreSQL runs outside Docker:

```bash
hostname -I
```

or

```bash
ip route get 1.1.1.1 | awk '{print $7; exit}'
```

Use this as DB_HOST in .env.

---

## ☸️ Kubernetes (In Progress 🚧)

This section will grow as Kubernetes learning progresses.

### Planned Work
- Kubernetes deployment manifests
- Service configuration (ClusterIP / NodePort)
- ConfigMaps & Secrets
- Pod scaling
- Ingress setup

### Future Commands

```bash
kubectl apply -f k8s/
kubectl get pods
kubectl get services
kubectl logs <pod-name>
```
