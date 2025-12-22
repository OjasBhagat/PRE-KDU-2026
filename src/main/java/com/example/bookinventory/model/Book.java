package com.example.bookinventory.model;

import java.util.UUID;

public class Book {
    private UUID id;
    private String title;
    private String author;

    public Book(){
    }

    public Book(UUID id, String title, String author) {
        this.id = id;
        this.author = author;
        this.title = title;

    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }
}
