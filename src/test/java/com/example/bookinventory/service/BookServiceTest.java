package com.example.bookinventory.service;

import com.example.bookinventory.model.Book;
import com.example.bookinventory.repository.BookRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class BookServiceTest {

    private BookService bookService;

    @BeforeEach
    void setUp() {
        BookRepository bookRepository = new BookRepository();
        bookService = new BookService(bookRepository);
    }

    @Test
    void shouldAddBookSuccessfully() {
        Book book = new Book(null, "Clean Code", "Robert Martin");

        Book savedBook = bookService.addBook(book);

        assertNotNull(savedBook.getId());
        assertEquals("Clean Code", savedBook.getTitle());
        assertEquals("Robert Martin", savedBook.getAuthor());
    }

    @Test
    void shouldReturnBookWhenIdExists() {
        Book savedBook = bookService.addBook(
                new Book(null, "Effective Java", "Joshua Bloch")
        );

        Book fetchedBook = bookService.getBookById(savedBook.getId());

        assertEquals(savedBook.getId(), fetchedBook.getId());
        assertEquals("Effective Java", fetchedBook.getTitle());
        assertEquals("Joshua Bloch", fetchedBook.getAuthor());
    }

    @Test
    void shouldReturnAllBooks() {
        bookService.addBook(new Book(null, "Book One", "Author One"));
        bookService.addBook(new Book(null, "Book Two", "Author Two"));

        List<Book> books = bookService.getAllBooks();

        assertEquals(2, books.size());
    }

    @Test
    void shouldUpdateExistingBook() {
        Book originalBook = bookService.addBook(
                new Book(null, "Old Title", "Old Author")
        );

        Book updatedBook = new Book(null, "New Title", "New Author");

        Book result = bookService.updateBook(originalBook.getId(), updatedBook);

        assertEquals(originalBook.getId(), result.getId());
        assertEquals("New Title", result.getTitle());
        assertEquals("New Author", result.getAuthor());
    }

    @Test
    void shouldDeleteBookSuccessfully() {
        Book book = bookService.addBook(
                new Book(null, "To Be Deleted", "Author")
        );

        bookService.deleteBook(book.getId());

        Book result = bookService.getBookById(book.getId());

        assertNull(result);
    }

    @Test
    void shouldReturnNullWhenBookNotFound() {
        UUID randomId = UUID.randomUUID();

        Book result = bookService.getBookById(randomId);

        assertNull(result);
    }
}
