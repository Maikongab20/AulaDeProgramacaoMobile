import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { Exercicio } from './src/primeiroExecicio';
import { IMC } from './src/calculadora';



export default function App() {

  return (
    <View style={styles.container}>
      {/* <Exercicio /> */}
      < IMC />
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 45,
  },
  text: {
    fontSize: 25,
    textAlign: 'center',
  }
});
