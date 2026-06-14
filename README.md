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

This section documents the Kubernetes setup and learning progress for this project.

---

## 📦 Resource Mapping

| Component | Kubernetes Object |
|----------|------------------|
| Node.js API server | Deployment |
| Environment variables | ConfigMap + Secret |
| DB migrations (one-off tasks) | Job |
| Scheduled tasks | CronJob |
| Database (optional in cluster) | StatefulSet *(or external DB recommended)* |
| Internal networking | Service |
| External access (Minikube) | Ingress |

---

## 🚀 Getting Started with Minikube

### Check installation

```bash
minikube version
kubectl version --client
```

### Start Minikube

```bash
minikube start
```

### Check status:

```bash
kubectl get nodes
```

### Build Docker Image

```bash
eval $(minikube docker-env)
docker build -t user-management-api .
```

Apply manifests:

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```
Or (recommended structure):

```bash
kubectl apply -f k8s/
```

### Access the app
Simplest way in Minikube:

```bash
minikube service user-management-api
```
It will open browser automatically.

### Open dashboard

```bash
minikube dashboard
```

### Check everything is running

```bash
kubectl get pods
kubectl get services
kubectl logs deployment/user-management-api
```

### Rebuild Image + Restart Deployment

#### Option 1

After code changes:
```bash
docker build -t user-management-api:latest .
```

If using Minikube's Docker daemon:
```bash
eval $(minikube docker-env)
docker build -t user-management-api:latest .
```

Then restart:
```bash
kubectl rollout restart deployment user-management-api
```

Verify:
```bash
kubectl get pods
```

#### Option 2
Delete Pod

Kubernetes will recreate it automatically:
```bash
kubectl delete pod <pod-name>
```

Example:

```bash
kubectl get pods
kubectl delete pod user-management-api-xxxxx
```

#### Option 3
Update Image Tag (Production Method)

Build:
```bash
docker build -t user-management-api:v2 .
```

Update deployment:
```bash
image: user-management-api:v2
```
Apply:
```bash
kubectl apply -f deployment.yaml
```
Kubernetes performs a rolling update.

### Clean up the resources

```bash
kubectl delete service user-management-api
kubectl delete deployment user-management-api
```

### Stop the Minikube cluster

```bash
minikube stop

```
Optionally, delete the Minikube VM:

```bash
minikube delete
```

### Planned Work
[x] Kubernetes deployment manifests 
[x] Service configuration (ClusterIP / NodePort)
[x] ConfigMaps & Secrets
- Pod scaling
- Ingress setup
