import {Book, BookModel, BookStatus} from '../models';
import {LibraryService} from './LibrarySerice';
import {NotFoundError} from '../errors/NotFoundError';

export class BookService extends LibraryService<Book>{
    constructor(){
        super(BookModel);
    }

    async borrowBook(bookId: string, memberId: string): Promise<Book>{
        const book = await this.model.findByIdAndUpdate(
            bookId,
            {
                status: BookStatus.BORROWED,
                borrowedBy: memberId
            },
            {new: true}
        );

        if(!book) throw new NotFoundError('Book not found');

        return book;
    }

    async reserveBook(bookId: string, memberId:string): Promise<Book>{
        const book = await this.model.findByIdAndUpdate(
            bookId,
            {$push: {reservations: memberId}},
            {new: true}
        );

        if(!book) throw new NotFoundError('book', bookId);

        return book;
    }
}


