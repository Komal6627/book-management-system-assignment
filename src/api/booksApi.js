// Helper for simulating network latency
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const LOCAL_STORAGE_KEY = 'books_db';

const INITIAL_BOOKS = [
  {
    "id": "1",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "genre": "Fiction",
    "publicationYear": 1925
  },
  {
    "id": "2",
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "genre": "Fiction",
    "publicationYear": 1960
  },
  {
    "id": "3",
    "title": "A Brief History of Time",
    "author": "Stephen Hawking",
    "genre": "Science",
    "publicationYear": 1988
  },
  {
    "id": "4",
    "title": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "genre": "History",
    "publicationYear": 2011
  },
  {
    "id": "5",
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "genre": "Fantasy",
    "publicationYear": 1937
  },
  {
    "id": "6",
    "title": "Gone Girl",
    "author": "Gillian Flynn",
    "genre": "Mystery",
    "publicationYear": 2012
  },
  {
    "id": "7",
    "title": "Educated",
    "author": "Tara Westover",
    "genre": "Biography",
    "publicationYear": 2018
  },
  {
    "id": "8",
    "title": "1984",
    "author": "George Orwell",
    "genre": "Fiction",
    "publicationYear": 1949
  },
  {
    "id": "9",
    "title": "The Alchemist",
    "author": "Paulo Coelho",
    "genre": "Fiction",
    "publicationYear": 1988
  },
  {
    "id": "10",
    "title": "Cosmos",
    "author": "Carl Sagan",
    "genre": "Science",
    "publicationYear": 1980
  },
  {
    "title": "The World of Facts",
    "author": "Russell Ash",
    "genre": "Science",
    "publicationYear": 1947,
    "id": "ANkQk__BC7A"
  },
  {
    "title": "When Love Is Unspoken: A Sweet Friends To Lovers",
    "author": "Mari Hernan",
    "genre": "Romance",
    "publicationYear": 2025,
    "id": "FEEutkytIrU"
  }
];

// Helper to load books from localStorage or initialize them
const loadBooksFromStorage = () => {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_BOOKS));
    return INITIAL_BOOKS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error("Failed to parse books from localStorage, resetting to initial books", e);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_BOOKS));
    return INITIAL_BOOKS;
  }
};

const saveBooksToStorage = (books) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(books));
};

/**
 * Fetch all books from localStorage with simulated delay
 * @returns {Promise<Array>} Array of book objects
 */
export const getBooks = async () => {
  await delay(300);
  return loadBooksFromStorage();
};

/**
 * Add a new book
 * @param {Object} book - Book data { title, author, genre, publicationYear }
 * @returns {Promise<Object>} Created book with assigned id
 */
export const addBook = async (book) => {
  await delay(300);
  const books = loadBooksFromStorage();
  const newBook = {
    ...book,
    id: Math.random().toString(36).substring(2, 11)
  };
  books.push(newBook);
  saveBooksToStorage(books);
  return newBook;
};

/**
 * Update an existing book by ID
 * @param {number|string} id - Book ID
 * @param {Object} bookData - Updated book data
 * @returns {Promise<Object>} Updated book object
 */
export const updateBook = async (id, bookData) => {
  await delay(300);
  const books = loadBooksFromStorage();
  const index = books.findIndex((b) => String(b.id) === String(id));
  if (index === -1) {
    throw new Error(`Book with ID ${id} not found`);
  }
  const updatedBook = { ...books[index], ...bookData };
  books[index] = updatedBook;
  saveBooksToStorage(books);
  return updatedBook;
};

/**
 * Delete a book by ID
 * @param {number|string} id - Book ID
 * @returns {Promise<Object>} Deleted book data
 */
export const deleteBook = async (id) => {
  await delay(300);
  const books = loadBooksFromStorage();
  const index = books.findIndex((b) => String(b.id) === String(id));
  if (index === -1) {
    throw new Error(`Book with ID ${id} not found`);
  }
  const deletedBook = books[index];
  const updatedBooks = books.filter((b) => String(b.id) !== String(id));
  saveBooksToStorage(updatedBooks);
  return deletedBook;
};
