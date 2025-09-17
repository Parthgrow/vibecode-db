import { z } from "zod" ; 


const UserSchema = z.object({
    id : z.number(), 
    name : z.string() 
}); 


type User = z.infer<typeof UserSchema>



function createDB<TSchemas extends Record<string, z.ZodTypeAny>>(schemas : TSchemas){
    return{
        schemas,
        query : <T extends keyof TSchemas>(table : T) => ({
            filter : (conditions : Partial<z.infer<TSchemas[T]>>) => ({
                execute : ()=> [] as z.infer<TSchemas[T]>[],
            }),
        }),
    }; 
}



const db = createDB({users : UserSchema}) ; 

const result = db.query("users")
.filter({id : 1})
.execute(); 


class DBError extends Error{}
class ValidationError extends DBError{}
class QueryError extends DBError{} 