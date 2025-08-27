export  type Guitar = {
    id : number
    name : string
    image : string
    description : string
    price : number
}

//Herencia ,si usas interfaces, agregas la palabra extends y quitas el &

export  type CartItem = Guitar &  {
    quantity : number
}


//export type GuitarID = Guitar['id']
    


