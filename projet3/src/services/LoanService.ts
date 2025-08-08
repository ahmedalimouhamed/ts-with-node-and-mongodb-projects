import {Loan, LoanModel} from '../models';
import {LibraryService} from './LibrarySerice';

export class LoanService extends LibraryService<Loan>{
    constructor(){
        super(LoanModel);
    }
}


