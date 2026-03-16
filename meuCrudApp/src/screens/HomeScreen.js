import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, Alert, TouchableOpacity } from "react-native";
import styles from "../styles/styles";

const BASE_URL = "https://proud-ends-clean.loca.lt";

export default function HomeScreen({ navigation }) {
  const [peoples, setPeoples] = useState([]);

  const loadPeoples = async () => {
    try {
      const response = await fetch(BASE_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "bypass-tunnel-reminder": "true",
        },
      });

      if (!response.ok) throw new Error("Erro ao buscar dados");

      const data = await response.json();
      setPeoples(data);
    } catch (error) {
      console.error("Erro no loadPeoples:", error);
      Alert.alert("Erro de Conexão", "Não foi possível carregar a lista. Verifique o servidor.");
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadPeoples);
    return unsubscribe;
  }, [navigation]);

  const deletePerson = (id) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este registro?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              const response = await fetch(`${BASE_URL}/${id}`, {
                method: "DELETE",
                headers: {
                  "bypass-tunnel-reminder": "true",
                },
              });

              if (response.ok) {
                loadPeoples(); 
              } else {
                Alert.alert("Erro", "Não foi possível excluir.");
              }
            } catch (error) {
              console.error("Erro ao deletar:", error);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={{ marginBottom: 15 }}>
        <Button
          title="Adicionar Pessoa"
          onPress={() => navigation.navigate("AddEdit")}
          color="#2196F3"
        />
      </View>

      <FlatList
        data={peoples}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ marginBottom: 10 }}>
              <Text style={{ fontWeight: "bold", fontSize: 16 }}>
                {item.firstname} {item.lastname}
              </Text>
              <Text style={{ color: "gray" }}>{item.email}</Text>
            </View>

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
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
          </View>
        )}
      />
    </View>
  );
}