import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import styles from "../styles/styles";

export default function AddEditScreen({ route, navigation }) {
  const person = route.params?.person;

  const [firstname, setFirstname] = useState(person?.firstname || "");
  const [lastname, setLastname] = useState(person?.lastname || "");
  const [email, setEmail] = useState(person?.email || "");

  const savePerson = () => {
    const newPerson = { firstname, lastname, email };

    if (person) {
      fetch(`http://localhost:3000/peoples/${person.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPerson),
      }).then(() => navigation.goBack());
    } else {
      fetch("http://localhost:3000/peoples", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newPerson),
      }).then(() => navigation.goBack());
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
      />

      <Button title="Salvar" onPress={savePerson} />
    </View>
  );
}