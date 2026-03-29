import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export default function Botao({ onPress, desabilitado }){

  return(
    <TouchableOpacity
      style={[
        styles.botao,
        { opacity: desabilitado ? 0.5 : 1 }
      ]}
      onPress={onPress}
      disabled={desabilitado}
    >
      <View style={styles.area}>
        <Text style={styles.texto}>
          {desabilitado ? 'Aguarde...' : 'Quebrar Biscoito'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao:{
    width:230,
    height:50,
    borderWidth:2,
    borderColor:'#dd7b22',
    borderRadius:25
  },
  area:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  texto:{
    fontSize:18,
    fontWeight:'bold',
    color:'#dd7b22'
  }
});