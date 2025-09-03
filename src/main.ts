import dayjs from 'dayjs'

// tipizzazione delle variabili

interface Recipe {
  userId: number;
}

interface User {
  birthDate: string;
}

async function getChefBirthday(id: number): Promise<string | undefined> {
  try {
    const response = await fetch(`https://dummyjson.com/recipes/${id}`);
    const obj: Recipe = await response.json();
    const response2 = await fetch(`https://dummyjson.com/users/${obj.userId}`)
    const birthday: User = await response2.json();
    const dateBirthday = dayjs(birthday.birthDate).format("MM-DD-YYYY")
    return dateBirthday
  } catch (error) {
    console.error(error)
  }
}

// esempi di utilizzo
(async () => {
  try {
    const birthday = await getChefBirthday(20);
    console.log('Ecco la data di nascita dello chef:', birthday);
  } catch (error: unknown) {
    console.error(error);
  }
})();
