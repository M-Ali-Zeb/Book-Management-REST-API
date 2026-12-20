# Online Bookstore Management API
**Course:** CS 224 – Web Technologies | **Assignment:** No. 02  
**Student:** Muhammad Ali Zeb | **Registration No.:** 24PWDSC0187  
**Instructor:** MD

## Setup
1. Install Node.js/npm and MongoDB Community Server (or prepare a MongoDB Atlas URI).
2. Extract this folder and open it in VS Code.
3. Run `npm install`.
4. Check `.env`. The included URI uses local MongoDB: `mongodb://127.0.0.1:27017/online_bookstore`.
5. Run `npm run dev` or `npm start`.
6. Open `http://localhost:3000/`.

## Routes
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/books` | List books |
| GET | `/api/books/:id` | Get one book |
| POST | `/api/books` | Add a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

POST/PUT JSON example:
```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "genre": "Fiction",
  "price": 1200,
  "publishedDate": "1988-04-15",
  "inStock": true
}
```
Search: `/api/books?author=paulo&genre=fiction`  
Pagination: `/api/books?page=1&limit=5` (default limit 10; maximum 100).

## Testing
Import `docs/Online_Bookstore_API.postman_collection.json` into Postman. Create a book first, copy its returned `_id` to the `bookId` collection variable, then test the ID-specific requests.

## Status codes
200 success; 201 created; 400 bad request/validation; 404 not found; 500 unexpected server error.

The project is configured for local MongoDB. It has not been deployed and no live URL is claimed.
