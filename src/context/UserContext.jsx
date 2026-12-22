
import { createContext } from "react";


// The UseContext () hook in react is used to share data between muitiple componet without passing props manully at every level. 

// CreateContext () :- create a context object 
//provider :- Makes data availble to child component
//useCintext() :- Reads the shared data



//create Context
//This context will store user realted data
export const UserContext = createContext();