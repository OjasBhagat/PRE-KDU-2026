# Pre-KDU-2026

# DATABASE ASSIGNMENT


##  Query I Basic JOIN - Show All Content with Categories

```sql
SELECT content.content_id , content.title , category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;

```
## Query I Output

![Query I Result](images/query1.png)


##  Query II Top Performers - Sorted by Popularity

```sql
SELECT title , rating , views_in_millions as views 
FROM content
ORDER BY views DESC;
```
## Query II Output

![Query I Result](images/query2.png)

##  Query III Category Analytics - Average Rating per Category

```sql
SELECT category.category_name , AVG(content.rating) as average_rating
FROM content
JOIN category
ON content.category_id = category.category_id
GROUP BY category_name;
```
## Query III Output

![Query I Result](images/query3.png)

##  Query IV High-Rated Content with Filters

```sql
SELECT content.title as title ,
       content.rating as rating ,
       content.views_in_millions as views ,
       category.category_name as category_name
FROM content 
JOIN category
ON content.category_id = category.category_id
WHERE rating > 8.5 AND content.views_in_millions > 100;

```
## Query IV Output

![Query I Result](images/query4.png)

##  Query V Index Demonstration

```sql
-- 1) EXPLAIN ANALYZE on QUERY-1
EXPLAIN ANALYZE
SELECT content.content_id , content.title , category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;

-- STEP 2 INDEX on category_id
CREATE INDEX idx_category_id ON content(category_id);

-- STEP 3 EXPLAIN ANALYZE after INDEXING
EXPLAIN ANALYZE
SELECT content.content_id , content.title , category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;
```

## Query V Output before index

![Query I Result](images/query5_before_index.png)

## Query V Output after indexing

![Query I Result](images/query5_after_index.png)

We can see there isnt much improvement in the performance of the query execution. Execution time remains nearly 0.1ms. This is because the database is small. But when the database increases in size there will be significant improvement in the query execution. 


# Concept Check

## Why #1: Why do we use Foreign Keys?
Foreign key helps maintain integrity and consistency between related tables. Foreign key ensures the value exists in the other table.
If someone tries to insert a content record with category_id = 999, it gives an error (a foreign key constraint fails).

![foreign key error](images/foreign_key_fail.png)


## Why #2: Why is ACID important for this database?
ACID properties are important because it ensures consistent and error-free operations. If 1000 users are watching "Stranger Adventures" at the same time we run a query that is modifying the views in the database. If any of the operation fails abrubtly we could have dirty writes. If an operation to increase the view count fails, without ACID peoperties we could lose updates.


## Why #3: Why would we create an index on category_id?
Index helps us to quickly locate row in a table , it avoids scanning the entire table.The index was created on category_id because during join we want to avoid scanning the entire table and have a quicker lookup using indexing. 