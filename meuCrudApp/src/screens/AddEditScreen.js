import React, { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import styles from "../styles/styles";

const BASE_URL = "https://proud-ends-clean.loca.lt";

export default function AddEditScreen({ route, navigation }) {
  const person = route.params?.person;

  const [firstname, setFirstname] = useState(person?.firstname || "");
  const [lastname, setLastname] = useState(person?.lastname || "");
  const [email, setEmail] = useState(person?.email || "");

  const savePerson = async () => {
    if (!firstname || !lastname || !email) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    const newPerson = { firstname, lastname, email };
    
    const url = person ? `${BASE_URL}/${person.id}` : BASE_URL;
    const method = person ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          "bypass-tunnel-reminder": "true",
        },
        body: JSON.stringify(newPerson),
      });

      if (response.ok) {
        Alert.alert("Sucesso", "Dados salvos com sucesso!");
        navigation.goBack();
      } else {
        const errorData = await response.text();
        console.log("Erro do servidor:", errorData);
        Alert.alert("Erro", "Não foi possível salvar os dados.");
      }
    } catch (error) {
      console.error("Erro na requisição:", error);
      Alert.alert("Erro de Conexão", "Verifique se o seu backend e o Localtunnel estão rodando.");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="First Name"
        value={firstname}
        onChangeText={setFirstname}
        style={styles.input}
      />

      <TextInput
        placeholder="Last Name"
        value={lastname}
        onChangeText={setLastname}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={{ marginTop: 20 }}>
        <Button title={person ? "Atualizar" : "Salvar"} onPress={savePerson} />
      </View>
    </View>
  );
}