# Task API

A lightweight REST API for managing tasks, built with Node.js and Express.

## Prerequisites

[Node.js](https://nodejs.org) v22.0.0 or higher

## Getting Started

1. Set up environment variables:
   Create a `.env` file in the root directory and configure your variables.
   ```env
   PORT=3000
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The server will watch for file changes and automatically restart.


## API Endpoints

 `GET`  Retrieve all tasks 
 `POST` Create a new task 
 `PATCH` Update an existing task 
 `DELETE` Delete a task 




## Environment setup

This project uses Node.js's built-in `--env-file` support to load environment variables during local development.

1. **Create your local `.env` file** by copying the example template:
   ```bash
   cp .env.example .env
   ```


2. **Configure your variables** inside `.env` (or keep the default values):

   | Variable | Description | Default |
   | :--- | :--- | :--- |
   | `PORT` | Port number the Express server listens on | `3000` |
   | `NODE_ENV` | Application environment (`development` or `production`) | `development` |

3. **Start the development server** with auto-reload and `.env` loading enabled:
   ```bash
   npm run dev
   ```


