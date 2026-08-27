# AeroVerse DevOps Implementation Plan

## Goal Description
The objective is to implement a complete, production-ready DevOps pipeline for the AeroVerse project, transforming it from a local development setup into a cloud-ready application. This includes containerization, infrastructure as code (IaC), configuration management, and CI/CD.

## User Review Required
- **Cloud Provider**: The target cloud is AWS EC2 (Ubuntu). You will need an AWS account and an IAM user with appropriate permissions to execute the Terraform scripts.
- **Database**: The setup will migrate the backend from H2 in-memory to a MySQL 8 container via Docker Compose.
- **Costs**: Running an EC2 instance and Elastic IP will incur AWS charges.

## Proposed Changes

### Dockerization
- **[NEW]** `backend/Dockerfile`: Multi-stage build using Java 21 and Maven.
- **[NEW]** `backend/.dockerignore`: Ignore target and IDE files.
- **[NEW]** `frontend/Dockerfile`: Multi-stage build using Node and Nginx for the React SPA.
- **[NEW]** `frontend/.dockerignore`: Ignore node_modules and dist.
- **[NEW]** `frontend/nginx.conf`: Nginx configuration for React SPA routing.
- **[NEW]** `docker-compose.yml`: Root orchestrator for frontend, backend, mysql, and phpmyadmin.

### Configuration
- **[MODIFY]** `backend/src/main/resources/application.yml`: Convert properties to YAML and configure MySQL datasource with environment variables. (Or create `application-prod.yml`).

### Infrastructure as Code (Terraform)
- **[NEW]** `terraform/main.tf`: Defines EC2, Security Groups, and Elastic IP.
- **[NEW]** `terraform/variables.tf`: Input variables.
- **[NEW]** `terraform/outputs.tf`: Outputs (e.g., EC2 Public IP).
- **[NEW]** `terraform/provider.tf`: AWS provider configuration.
- **[NEW]** `terraform/terraform.tfvars.example`: Example variables file.

### Configuration Management (Ansible)
- **[NEW]** `ansible/inventory.ini`: Target hosts.
- **[NEW]** `ansible/deploy.yml`: Playbook to install dependencies, copy project, and run docker-compose.
- **[NEW]** `ansible/ansible.cfg`: Ansible configuration.

### CI/CD and Version Control
- **[NEW]** `.github/workflows/deploy.yml`: GitHub Actions pipeline for build and test.
- **[NEW]** `.gitignore`: Ignore Terraform state, AWS keys, node_modules.
- **[NEW]** `README.md`: Comprehensive documentation for the DevOps pipeline.

## Verification Plan
### Automated Tests
- `terraform validate`
- `docker compose config`
- Maven build check

### Manual Verification
- User executes `terraform apply`, updates `inventory.ini`, and runs `ansible-playbook`.
