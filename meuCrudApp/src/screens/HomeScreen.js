import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button } from "react-native";
import styles from "../styles/styles";

export default function HomeScreen({ navigation }) {
  const [peoples, setPeoples] = useState([]);

  const loadPeoples = () => {
    fetch("http://localhost:3000/peoples")
      .then((response) => response.json())
      .then((data) => setPeoples(data))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadPeoples);
    return unsubscribe;
  }, [navigation]);

  const deletePerson = (id) => {
    fetch(`http://localhost:3000/peoples/${id}`, {
      method: "DELETE",
    }).then(() => loadPeoples());
  };

  return (
    <View style={styles.container}>
      <Button
        title="Adicionar Pessoa"
        onPress={() => navigation.navigate("AddEdit")}
      />

      <FlatList
        data={peoples}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>
              {item.firstname} {item.lastname}
            </Text>
            <Text>{item.email}</Text>

            <Button
              title="Editar"
              onPress={() => navigation.navigate("AddEdit", { person: item })}
            />

            <Button
              title="Excluir"
              onPress={() => deletePerson(item.id)}
              color="red"
            />
          </View>
        )}
      />
    </View>
  );
}