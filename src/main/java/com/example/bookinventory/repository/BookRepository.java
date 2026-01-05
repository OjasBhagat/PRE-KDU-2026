package com.example.bookinventory.repository;
import com.example.bookinventory.model.Book;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.stream.Collectors;

@Repository
public class BookRepository {
    private final Map<UUID,Book> storage = new HashMap<>();
//    private final Map<String,Book> AuthorStorage = new HashMap<>();

    public Book saveBook(Book book){
        storage.put(book.getId(),book);
        return book;
    }
    public Optional<Book> findBook(UUID id){
        return Optional.ofNullable(storage.get(id));
    }
    public List<Book> findAll(){
        return new ArrayList<>(storage.values());
    }
    public Book updateBook(UUID id , Book updatedBook){
        storage.put(id,updatedBook);
        return updatedBook;
    }
    public void deleteBook(UUID id){
        storage.remove(id);
    }
    public List<Book> findAuthor(String author_name){
        return new ArrayList<>(storage.values().stream()
                .filter(book -> book.getAuthor().equals(author_name))
                .collect(Collectors.toList()));
    }

}
