import { useEffect, useState } from "react";

import { View, Text, FlatList, Image,StyleSheet } from "react-native";

import axios from "axios";

export default function App() {
    const [drinks, setDrinks] = useState([]);

    async function fetchDrinks() {
        try {
          const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a")
          setDrinks(response.data.drinks);
          console.log(response.data); 
        } catch (error) {
          console.log("Erro ao buscar Produtos")
        }
    }

    useEffect(() => {
      fetchDrinks();
     }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Lista de Drinks!</Text>
      <FlatList 
        data={drinks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({item}) => (
          <View style={styles.card}>
              <Text style={styles.name}>{item.strDrink}</Text>
              <Text>{item.strCategory}</Text>
              <Text style={{textAlign: 'center'}}>{item.strInstructions}</Text>
              <Image
              style={{width: 100, height: 100, borderRadius: 10,}}
              source={{uri: item.strDrinkThumb}}
              />
              <Text>{item.strIngredient1}</Text>
          </View>
        )}
      />
    </View>
  );  
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 50,
    color: "red"
  },

  card: {
    backgroundColor: "#DDD",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    backgroundColor: "gray"
  },

  name : {
    fontSize: 25,
    fontWeight: "bold",
  },

})
