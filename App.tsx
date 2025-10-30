import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { Exercicio } from './src/primeiroExecicio';
import { IMC } from './src/calculadora';
import { BlocoDeNotas } from './src/blocoDeNotas';



export default function App() {

  return (
    <View style={styles.container}>
      {/* <Exercicio /> */}
      {/*< IMC /> */}
      <BlocoDeNotas />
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
