# project-template

This is a simple monorepo template for a web application with a Python backend and a React frontend. Before starting, replace this paragraph with a brief description of the actual project.

# Getting started

## First-time setup

Make sure you have Docker, Node.js with Yarn, and Python with uv installed. Dependencies will be installed automatically for you when you start the app for the first time.

## Start the app locally

All you need to do is run `scripts/start` to start everything locally. Under the hood, the `honcho` process runner will take care of starting everything locally in a way that all components can correctly communicate with each other.

By default, the frontend will be available at `https://localhost:14000` and the backend at `http://localhost:14001`. You can read API documentation at `http://localhost:14001/api/docs`.

## Testing

You can run `scripts/test` to lint and test the frontend and backend (this does not run E2E tests).

To run E2E tests, run `yarn test-e2e` from the `frontend/` directory. Playwright starts the app with `scripts/start` if it isn't already running, and stops it afterwards. The first time, run `yarn playwright install chromium` to download the browser.
