# API Testing Guide
Base URL: `http://localhost:3000`

1. Start MongoDB and run `npm install`, then `npm run dev`.
2. Import the Postman collection in this folder.
3. Run Create book. Copy the returned `data._id` into the `bookId` collection variable.
4. Run Get book by ID, Update book, and Delete book.
5. Test list/search/pagination with `GET /api/books?author=paulo&genre=fiction&page=1&limit=5`.

Expected statuses: GET 200, POST 201, successful PUT/DELETE 200, invalid input 400, missing book 404.
