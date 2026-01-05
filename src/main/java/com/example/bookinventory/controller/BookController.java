package com.example.bookinventory.controller;

import com.example.bookinventory.model.Book;
import com.example.bookinventory.service.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping("/book")
    public Book addBook(@RequestBody Book book) {
        return bookService.addBook(book);
    }
    @GetMapping("/book/{id}")
    public Book getBook(@PathVariable UUID id){
        return bookService.getBookById(id);
    }
    @GetMapping("/books")
    public List<Book> getAllBooks(){
        return bookService.getAllBooks();
    }
    @PutMapping("/book/{id}")
    public Book updateBook(@PathVariable UUID id , @RequestBody Book book){
        return bookService.updateBook(id,book);
    }
    @DeleteMapping("/book/{id}")
    public String deleteBook(@PathVariable UUID id){
        bookService.deleteBook(id);
        return "SUCCESS";
    }
    @GetMapping("book/author/{author_name}")
    public List<Book> findByAuthor(@PathVariable String author_name){
        return bookService.findAuthor(author_name);
    }
}
