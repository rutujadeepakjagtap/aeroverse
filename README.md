# AeroVerse - Enterprise Airline Reservation & Operations Management System

A complete DevOps pipeline transforming a full-stack Spring Boot and React application into a highly available, containerized, and automated cloud-native application on AWS.

## Architecture

* **Frontend**: React, Vite, TypeScript, Tailwind CSS (Nginx served)
* **Backend**: Spring Boot 3, Java 21, Spring Data JPA, JWT Authentication
* **Database**: MySQL 8.0 (Dockerized)
* **Infrastructure**: AWS EC2 (Ubuntu), Security Groups, Elastic IP provisioned by Terraform
* **Configuration Management**: Ansible
* **Containerization**: Docker & Docker Compose
* **CI/CD**: GitHub Actions

## Deployment Steps

This project is fully automated. You only need to run the Terraform to create the infrastructure, update the Ansible inventory, and run the deployment playbook.

### 1. Terraform (Infrastructure Provisioning)
Navigate to the `terraform/` directory.

```bash
cd terraform
# Copy the example tfvars and insert your AWS Key Pair name
cp terraform.tfvars.example terraform.tfvars

terraform init
terraform plan
terraform apply
```
*Note the `instance_public_ip` returned in the output.*

### 2. Ansible (Configuration & Deployment)
Navigate to the `ansible/` directory.

```bash
cd ansible
```
Edit the `inventory.ini` file and replace the dummy IP address with the EC2 Public IP you received from Terraform.

```bash
# Run the playbook
ansible-playbook deploy.yml
```

This will:
- Update the Ubuntu server
- Install Docker and Docker Compose
- Install Git
- Copy the AeroVerse project to `/opt/aeroverse`
- Build the multi-stage Docker images for the Frontend and Backend
- Start the full stack (Frontend, Backend, MySQL, phpMyAdmin) in detached mode using `docker compose up -d`

### 3. Local Docker Testing

You can easily run the entire stack locally with a single command from the project root:

```bash
docker compose up --build
```
- Frontend: `http://localhost:80`
- Backend API: `http://localhost:8080`
- phpMyAdmin: `http://localhost:8081`

## Git Commands
```bash
git add .
git commit -m "Complete DevOps Pipeline"
git push origin main
```
Pushing to the main branch will trigger the GitHub Actions CI/CD pipeline which will build the backend, frontend, and Docker images.
