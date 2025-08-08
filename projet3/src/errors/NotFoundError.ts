export class NotFoundError extends Error{
    public readonly statusCode: number = 404;

    constructor(resourceName: string, id?: string){
       const message = id 
            ? `${resourceName} with id ${id} not found`
            : `${resourceName} not found`;
        super(message);
        this.name = 'NotFoundError';
    }
}