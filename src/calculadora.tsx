import { useState } from 'react';
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard} from 'react-native';

export function IMC(){

  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState<string | null>(null);
  const [classificacao, setClassificacao] = useState('');

  const handleCalcular = () => {
    Keyboard.dismiss();
    const p = parseFloat(peso);
    const a = parseFloat(altura);
    
    if(!p || !a || a <= 0 ){
      alert('Por favor, insira valores válidos para peso e altura.');
      return;
    }
    
    const resultadoImc = p / (a * a);
    setImc(resultadoImc.toFixed(2));

    if(resultadoImc < 18.5){
      setClassificacao('Classificação: Abaixo do peso');
    } else if(resultadoImc < 25){
      setClassificacao('Classificação: Peso normal');
    }else if(resultadoImc < 30){
      setClassificacao('Classificação: Sobrepeso');
    }else{
      setClassificacao('Classificação: Obesidade');
    }
  }

  const handleLimpar = () => {
    setPeso('');
    setAltura('');
    setImc(null);
    setClassificacao('');
  }
  

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Calculadora IMC</Text>
      </View>

      <View style={styles.header}>
        <TextInput style={styles.input} placeholder="Informe o Peso:" placeholderTextColor='#EEE'keyboardType='numeric' onChangeText={setPeso} value={peso}/>
        <TextInput style={styles.input} placeholder="Informe a Altura:" placeholderTextColor='#EEE'keyboardType='numeric' onChangeText={setAltura} value={altura}/>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.btn} onPress={handleCalcular}>
          <Text style={styles.textBtn}> Calcular </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={handleLimpar}>
          <Text style={styles.textBtn}> Limpar </Text>
        </TouchableOpacity>
      </View>
      {imc &&(
        <View style={styles.resp}>
          <Text style={styles.testResp}>Seu IMC é: {imc} </Text>
          <Text style={styles.testResp}>{classificacao}</Text>
        </View>
      )}
    </View>
)};
const styles = StyleSheet.create({
  container:{
    flex:1,
    width:'100%',
    backgroundColor: '#232323'
  },
  header:{
      backgroundColor: '#101010',
      paddingVertical:50,
      marginBottom:10
  },
  headerText:{
    color:'#CCCCCC',
    fontSize:25,
    fontWeight:900,
    textAlign:'center'
  },
  input:{
    color:'#EEEEEE',
    fontSize:18,
    backgroundColor:'#171717',
    marginHorizontal:10,
    padding:15,
    borderRadius:10,
    marginBottom:15  
  },
  buttons:{
    backgroundColor:'#101010',
    padding:25,
    flexDirection:'row',
    justifyContent:'space-around',
    marginBottom:10

  },
  btn:{
    backgroundColor:'#0abaa4',
    padding:15,
    width:150,
    borderRadius:10,
    
  },
  textBtn:{
    textAlign:'center',
    fontSize:20,
    fontWeight:'bold',
  },
  resp:{
    backgroundColor:'#101010',
    padding:40,
    justifyContent:'center',
    alignItems:'center'
    
  },
  testResp:{
    color:'#ccc',
    fontSize:20,
    fontWeight:'bold',

  }
  
})