import {Member, MemberModel, MemberType} from '../models';
import {LibraryService} from './LibrarySerice';

export class MemberService extends LibraryService<Member>{
    constructor(){
        super(MemberModel);
    }
}


