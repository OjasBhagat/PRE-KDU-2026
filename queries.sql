USE streamflix;

-- QUERY-I Joining content and category 
SELECT content.content_id , content.title , category.category_name
FROM content
JOIN category
ON content.category_id = category.category_id;

-- QUERY-II TOP Performers - Sorted by Categories
SELECT title , rating , views_in_millions as views 
FROM content
ORDER BY views DESC;

-- QUERY-III Category Analytics - Average Rating per Category
SELECT category.category_name , AVG(content.rating) as average_rating
FROM content
JOIN category
ON content.category_id = category.category_id
GROUP BY category_name;

-- QUERY-IV High rated content with filters
SELECT content.title as title ,
	   content.rating as rating ,
       content.views_in_millions as views ,
       category.category_name as category_name
FROM content 
JOIN category
ON content.category_id = category.category_id
WHERE rating > 8.5 AND content.views_in_millions > 100;

-- QUERY-V INDEX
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