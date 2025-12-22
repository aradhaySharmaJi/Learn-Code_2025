
class Book {
  private currentPage = 1;

  constructor(
    private readonly title: string,
    private readonly author: string,
    private readonly pages: string[],
  ) {}

  getTitle(): string {
    return this.title;
  }

  getAuthor(): string {
    return this.author;
  }

  turnPage(): void {
    if (this.currentPage < this.pages.length) {
      this.currentPage++;
    }
  }

  getCurrentPage(): string {
    return this.pages[this.currentPage - 1];
  }
}

class BookRepository {
  save(book: Book): void {
    // logic only 
  }
}

class LibraryLocator {
  locate(book: Book): string {
    return `Shelf 3, Room 1`;
  }
}

interface Printer {
  printPage(page: string): void;
}

class PlainTextPrinter implements Printer {
  printPage(page: string): void {
    console.log(page);
  }
}

class HtmlPrinter implements Printer {
  printPage(page: string): void {}
}

class BookService {
  constructor(
    private repository: BookRepository,
    private locator: LibraryLocator,
    private printer: Printer,
  ) {}

  save(book: Book): void {
    this.repository.save(book);
  }

  printCurrentPage(book: Book): void {
    this.printer.printPage(book.getCurrentPage());
  }

  getLocation(book: Book): string {
    return this.locator.locate(book);
  }
}
