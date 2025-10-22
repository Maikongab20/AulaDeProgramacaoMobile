import { useState } from "react"
import { Button, StyleSheet, Text, View } from "react-native"





export  function Exercicio() {

  const [nome, setNome] = useState('maikon')
  const [ idade, setIdade ] = useState(0)
  const [state, setState] = useState(false)

  const handleLimpa = () => {
    setNome('')
    setIdade(0)
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}> ola {nome}, vc tem {idade} anos </Text>
      { nome === '' && 
      <>
      <Button title="alexandre - (85)" onPress={() => { setNome('Luis alexandre'); setIdade(85); }} />
      <Button title="andré - (72)"  onPress={() => { setNome('André'); setIdade(72); }} />
      <Button title="marco - (69)"  onPress={() => { setNome('Marco'); setIdade(69); }} />
      <Button title="kawazaka - (36)"  onPress={() => { setNome('Kawazaka'); setIdade(36); }} />
      </>
      }
      { nome != '' &&
        <Button title="Limpa" color={'#f00'} onPress={handleLimpa} />
      }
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
