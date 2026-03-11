export function getLongestBookByAuthorName(authors, books, authorName) {
    /*  A book have one author but an author can create multiple books.
    The ID is a unique identifier (number) of the Author. In our dataset they name (string) is also unique.
    The title (string) is of course the title of the book. The pages (number) shows how long the book is
in page number, the release_year (number) is the release year of the book, the author_id (number)
is the ID of the author from the authors array.

Implement a function which returns the longest book's title from the given author. The longest book is a book 
which the pages number is the highest. 
The author is given by its name.*/
    let author = authors.find(a => a.name == authorName);

    if (!author){
        return null;
    }

    const authorBooks = books.filter(book => book.author_id === author.id)
    
    if (authorBooks.length === 0) {
        return null;
    }

    const longestBook = authorBooks.reduce((max, book) =>
        book.pages > max.pages ? book : max
    );
    
    return longestBook.title;
}