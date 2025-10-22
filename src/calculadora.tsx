import {View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';

export function IMC(){
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Calculadora IMC</Text>
      </View>

      <View style={styles.header}>
        <TextInput style={styles.input} placeholder="Informe o Peso:"placeholderTextColor='#EEE'/>

      </View>
    </View>
)};
const styles = StyleSheet.create({
  container:{
    flex:1,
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
    borderRadius:10
  }
  
})