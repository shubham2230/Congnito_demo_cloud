# Cognito Demo with Google Sign-In

A demonstration application that integrates Google Sign-In with AWS Cognito Identity Pool to access AWS S3 resources.

## Overview

This project showcases how to:
- Authenticate users using Google Sign-In
- Exchange Google ID tokens for AWS temporary credentials via Cognito Identity Pool
- Use those credentials to access AWS S3 buckets

## Features

- 🔐 Google Sign-In authentication
- 🔄 AWS Cognito Identity Pool integration
- 📦 S3 bucket access using temporary AWS credentials
- 🌐 Simple web-based interface

## Prerequisites

- AWS Account with:
  - Cognito Identity Pool configured
  - S3 bucket created
  - Appropriate IAM roles and policies set up
- Google Cloud Project with OAuth 2.0 credentials
- Web server to host the application (or use a local server)

## Setup

1. **Configure AWS Cognito Identity Pool**
   - Create an Identity Pool in AWS Cognito
   - Configure Google as an identity provider
   - Set up IAM roles for authenticated and unauthenticated users
   - Note your Identity Pool ID and AWS Region

2. **Configure Google OAuth**
   - Create a project in Google Cloud Console
   - Enable Google Sign-In API
   - Create OAuth 2.0 credentials
   - Add authorized JavaScript origins and redirect URIs
   - Note your Google Client ID

3. **Update Configuration**
   - Open `app.js` and update:
     - `IDENTITY_POOL_ID`: Your Cognito Identity Pool ID
     - `AWS_REGION`: Your AWS region (e.g., `us-east-1`)
     - `S3_BUCKET`: Your S3 bucket name
   - Open `index.html` and update:
     - `data-client_id`: Your Google OAuth Client ID

## Usage

1. Open `index.html` in a web browser (or serve via a web server)
2. Click the Google Sign-In button
3. Sign in with your Google account
4. Once authenticated, click "List S3 Objects" to test S3 access

## File Structure

```
cognito-demo/
├── index.html    # Main HTML file with Google Sign-In integration
├── app.js        # JavaScript logic for Cognito and S3 access
└── README.md     # This file
```

## Technologies Used

- AWS SDK for JavaScript
- AWS Cognito Identity Pool
- AWS S3
- Google Identity Services
- HTML/CSS/JavaScript

## Security Notes

⚠️ **Important**: This is a demo application. For production use:
- Never commit actual credentials or sensitive configuration to version control
- Use environment variables or secure configuration management
- Implement proper error handling and logging
- Add HTTPS for secure communication
- Review and restrict IAM permissions to minimum required

## License

This project is for demonstration purposes.

