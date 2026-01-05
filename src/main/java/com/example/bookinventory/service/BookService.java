package com.example.bookinventory.service;

import com.example.bookinventory.model.Book;
import com.example.bookinventory.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class BookService {

    private final BookRepository bookStorage;

    public BookService(BookRepository bookStorage) {
        this.bookStorage = bookStorage;
    }

    public Book addBook(Book book){
        book.setId(UUID.randomUUID());
        return bookStorage.saveBook(book);
    }
    public Book getBookById(UUID id){
    return bookStorage.findBook(id).orElse(null);
    }
    public List<Book> getAllBooks(){
        return bookStorage.findAll();
    }
    public Book updateBook(UUID id , Book updatedBook){
        updatedBook.setId(id);
        return bookStorage.updateBook(id, updatedBook);
    }
    public void deleteBook(UUID id){
        bookStorage.deleteBook(id);
    }
    public List<Book> findAuthor(String author_name){
        return bookStorage.findAuthor(author_name);
    }
}
