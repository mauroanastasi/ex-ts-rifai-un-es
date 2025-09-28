type Ricette = {
    id: number,
    name: string,
    ingredients: string[],
    instructions: string[],
    prepTimeMinutes: number,
    caloriesPerServing: number,
    cookTimeMinutes: number,
    cuisine: string,
    difficulty: string,
    image: string
    mealType: string[]
    rating: number,
    reviewCount: number,
    servings: number,
    tags: string[],
    userId: number
}

type Coordinates = {
    lat: number;
    lng: number;
};

type Address = {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    country: string;
    coordinates: Coordinates;
};

type Company = {
    name: string;
    department: string;
    title: string;
    address: Address;
};

type Bank = {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
};

type Cryptoo = {
    coin: string;
    wallet: string;
    network: string;
};

type Hair = {
    color: string;
    type: string;
};

type Chef = {
    id: number;
    firstName: string;
    lastName: string;
    maidenName: string;
    gender: string;
    age: number;
    birthDate: string;
    email: string;
    phone: string;
    username: string;
    password: string;
    image: string;
    ip: string;
    macAddress: string;
    userAgent: string;
    bloodGroup: string;
    eyeColor: string;
    height: number;
    weight: number;
    university: string;
    role: string;
    ssn: string;
    ein: string;

    address: Address;
    company: Company;
    bank: Bank;
    crypto: Cryptoo;
    hair: Hair;
};
const getChefBirthday = async (id: number): Promise<string> => {


    let ric: Response
    let ricetta: Ricette


    try {
        ric = await fetch(`https://dummyjson.com/recipes/${id}`)
        if (!ric.ok) {
            throw new Error(`Impossibile trovare la ricetta con ID ${id}`);
        }
        ricetta = await ric.json()
        console.log(`ecco la ricetta`, ricetta)

    } catch (error) {
        throw new Error(`Non è stato possibile trovare la ricetta con id ${id}`)
    }

    let chef: Response
    let idChef: Chef


    try {
        chef = await fetch(`https://dummyjson.com/users/${ricetta.userId}`)
        if (!chef.ok) {
            throw new Error(`Impossibile trovare lo chef con ID ${recipeData.userId}`);
        }
        idChef = await chef.json()
        console.log(`Ecco l'id dello chef`, idChef)

    } catch (error) {
        throw new Error(`Non è stato possibile trovare lo chef con id ${ricetta.userId}`)

    }
    return idChef.birthDate

}

(async () => {
    try {
        const birthDate = await getChefBirthday(3)
        console.log(`Ecco la data di compleanno dello chef:`, birthDate)

        if (birthDate === undefined) {
            throw new Error(`Hai inserito un id non valido`)
        }

    } catch (error) {
        console.error(error)

    } finally {
        console.log(`Fine operazione!`)
    }
})();
