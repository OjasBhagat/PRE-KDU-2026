USE streamflix;

-- QUERY-I Get a list of all content titles that belong to the 'Documentaries'category, was released in 2024 and has a rating higher than 8.0. We need the Title and the Category Name in the final report.
SELECT content.title as title ,
category.category_name as category_name
FROM content 
JOIN category
ON content.category_id = category.category_id
WHERE rating > 8.0 AND (content.release_year = 2024) AND category.category_name = "Documentaries";

-- QUERY-II We don't just want to know Views or Ratings separately. We need a combined 'Success Score' for our dashboard.
select title , (rating + views_in_millions) as success_score 
FROM content
WHERE (rating + views_in_millions) > 100.0

