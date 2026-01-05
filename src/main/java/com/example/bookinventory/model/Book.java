package com.example.bookinventory.model;

import java.util.UUID;

public class Book {
    private UUID id;
    private String title;
    private String author;
    private Integer price;

    public Book(){
    }

    public Book(UUID id, String title, String author , Integer price) {
        this.id = id;
        this.author = author;
        this.title = title;
        this.price = price;

    }

    public Integer getPrice() {
        return price;
    }

    public void setPrice(Integer price) {
        this.price = price;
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
