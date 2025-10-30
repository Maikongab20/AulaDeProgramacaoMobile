import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from "react-native";



export function BlocoDeNotas(){

const [] = useState()



    return(
        <View style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.textHeader}>Bloco de Notas</Text>
            </View>


            <TextInput placeholder="Sem Notas" 
                       numberOfLines={20}
                       multiline={true}
                       style={styles.input}
            />
            <TouchableOpacity style={styles.btn}>
                <Text style={styles.textBtn}>+</Text>
            </TouchableOpacity>
        </View>
    )

    
}

const styles = StyleSheet.create({
      container:{
        flex: 1,
        width: '100%',
        
      },
        header:{
            backgroundColor:'#069',
            padding:40,
            marginTop:50

        },
        textHeader:{
            color:'#fff',
            fontSize:20,
            textAlign:'center',
            fontWeight:900,
        },
        input:{
            fontSize:18,
            padding:20,
            
        },
        btn:{
            backgroundColor:'#069',
            width:80,
            height:80,
            borderRadius:40,
            position:'absolute',
            bottom:40,
            right:30,
            justifyContent:'center',
            alignItems:'center',
        },
        textBtn:{
            position:'relative',
            fontSize:50,
            top:-2,
            fontWeight:'bold',
            color:'#fff',
        }
      
    });

