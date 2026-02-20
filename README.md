# Logs to S3 – Lambda & ECS

Reference implementation for sending logs from **AWS Lambda** and **Amazon ECS** directly to **Amazon S3** for cost-effective, long-term storage.

This repository accompanies the detailed blog explaining the architecture, implementation, and cost comparison.

---

## 🚀 Overview

Instead of retaining logs in Amazon CloudWatch, this setup:

- Sends logs directly to Amazon S3  
- Organizes logs in a partitioned (date/service-based) structure  
- Supports long retention with lifecycle policies  
- Can be queried using Amazon Athena (optional)  

---

## 🔐 Requirements

- S3 bucket with lifecycle policy  
- IAM role with `s3:PutObject` permission  
- Structured JSON logging  

---

## 💰 Why S3?

- Lower storage cost  
- Flexible retention  
- Lifecycle transitions (IA / Glacier)  
- Suitable for high log volume workloads  

---

## 📖 Blog

For full architecture details and cost breakdown, refer to the blog:

👉 [https://www.sls.guru/blog/cloudwatch-logs-at-scale]

---

## 📜 License

MIT
