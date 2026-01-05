# Pre-KDU-2026

# DATABASE ASSIGNMENT


##  Query I Basic JOIN - Show All Content with Categories

```sql
SELECT content.title as title ,
category.category_name as category_name
FROM content 
JOIN category
ON content.category_id = category.category_id
WHERE rating > 8.0 AND (content.release_year = 2024) AND category.category_name = "Documentaries";

```

##  Query II Top Performers - Sorted by Popularity

```sql
select title , (rating + views_in_millions) as success_score 
FROM content
WHERE (rating + views_in_millions) > 100.0
```
