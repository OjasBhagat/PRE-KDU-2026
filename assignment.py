def passwordValidator():
    password = input("Enter password: ")
    confirm = input("Confirm password: ")

    print("Length 1:", len(password))
    print("Length 2:", len(confirm))
    print("Lengths match:", len(password) == len(confirm))
    print("Strings match:", password == confirm)


def genrePreference():
    genres_list = []

    print("Enter 10 movie genres:")
    for _ in range(10):
        genre = input("Genre: ")
        genres_list.append(genre)

    genres_set = set(genres_list)

    genres_dict = {}
    for genre in genres_list:
        if genre in genres_dict:
            genres_dict[genre] += 1
        else:
            genres_dict[genre] = 1

    print("\nList:", genres_list)
    print("Set:", genres_set)
    print("Dictionary:", genres_dict)


def topWatched():
    with open("watchlist.csv", "r") as file:
        data = file.read()

    movies = data.split(",")
    movie_count = {}

    for movie in movies:
        movie = movie.strip()
        movie_count[movie] = movie_count.get(movie, 0) + 1

    sorted_movies = sorted(movie_count.items(), key=lambda x: x[1], reverse=True)

    print("Top 3 Most Watched Movies:")
    for movie, count in sorted_movies[:3]:
        print(movie, ":", count)


def main():
    passwordValidator()
    genrePreference()
    topWatched()


if __name__ == "__main__":
    main()
