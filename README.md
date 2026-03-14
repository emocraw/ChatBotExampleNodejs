# agentStockApi

## Project Structure

```
.
|- app.js
|- src
|  |- config
|  |  |- env.js
|  |- controllers
|  |  |- productController.js
|  |- constants
|  |  |- api.js
|  |- helpers
|  |  |- errorHandler.js
|  |  |- logger.js
|  |- routes
|  |  |- index.js
|  |  |- productRoutes.js
|  |- services
|  |  |- productService.js
|  |- app.js
|  |- index.js
|- .env.example
```

## Run

1. Copy `.env.example` to `.env`
2. Set your token values in `.env`
3. Start the app:

```bash
npm start
```

## Endpoints

- `GET /health`
- `POST /api/product/fetch`
