# Chat app

React and Socket.IO group chat. Tested locally with Node.js 26 and npm 11.
No database or API keys are required.

## Local setup

From the repository root, install dependencies once.

```sh
npm ci --prefix backend
npm ci --prefix frontend --legacy-peer-deps
```

Start the backend in one terminal.

```sh
npm start --prefix backend
```

Start React in a second terminal from the same directory.

```sh
HOST=localhost npm start --prefix frontend
```

Open http://localhost:3000 in two tabs and join the same group with different
names. The backend listens at http://localhost:3001 and allows the frontend
origin on port 3000. Keep both terminals open and use Ctrl+C in each to stop.

The React scripts enable Node's legacy OpenSSL provider for webpack 4.




https://github.com/user-attachments/assets/31527184-610d-44c0-83c6-c6df91e7f340


