# 🏡 CozyCorner Real Estate Application Features

## Overview
A scalable Next.js real estate application designed as a fully-featured, enterprise-grade apartment rental platform. Built with a Next.js frontend, Node.js backend, and deployed on AWS infrastructure (EC2 + managed services).

### Application Interface
![CozyCorner Real Estate Application](cozycorner-real-estate.png)


## User Management & Authentication
- **Role-based Access Control**: Two primary user roles - `Tenant` and `Manager`
- **AWS Cognito Integration**: Secure authentication and user management; integrates with API Gateway for JWT-based authorization
- **Multi-role Dashboard**: Dedicated interfaces for both tenants and property managers

## Property Search & Discovery
- **Location-based Search**: Find properties by specific locations and neighborhoods
- **Interactive Map View**: Visualize property locations with integrated mapping functionality
- **Advanced Filtering System**:
  - Price range (min-max)
  - Number of bedrooms
  - Property type
  - Amenities
  - Custom filter combinations

## Tenant Experience Features
- **Property Favorites**: Save and manage favorite properties
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Updates**: Dynamic property availability and pricing

## Management Capabilities
- **Property Management Dashboard**: Comprehensive tools for managers to list, edit, and manage properties
- **Tenant Dashboard**: Streamlined interface for tenants to browse, save, and track applications
- **Analytics & Reporting**: Insights into property performance and tenant engagement

## Technical Infrastructure
- **AWS EC2 Deployment**: Application servers hosted on EC2 instance.
- **API Gateway for Securing Requests**: All client-to-backend traffic routed through AWS API Gateway to enforce authentication/authorization (Cognito authorizers), request validation, rate limiting, and central logging.
- **Relational Database (RDS)**: Primary datastore on Amazon RDS (PostgreSQL).
- **S3 Object Store for Images**: Amazon S3 used for storing property images and assets. Leverage presigned URLs for secure uploads/downloads.
- **Networking & Security**: Deployed within a VPC with public, and private subnets for RDS and backend services, security groups for application protection.

## Architecture & Design

### System Architecture
![AWS Cloud Architecture](aws-cloud-architecture.jpg)


### Database Design
![Entity Relationship Diagram](ERD_entity-relation-diagram.jpg)
