import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

import Botao from '../components/Botao';
import { salvarHorario, pegarHorario } from '../services/storage';
import { calcularTempoRestante } from '../utils/time';

export default function Home(){

  const [textoFrase, setTextoFrase] = useState('');
  const [img, setImg] = useState(require('../assets/biscoito.png'));
  const [podeAbrir, setPodeAbrir] = useState(true);
  const [tempoRestante, setTempoRestante] = useState('');

  const frases = [
    'Siga os bons e aprenda com eles.', 
    'O bom-senso vale mais do que muito conhecimento.', 
    'O riso é a menor distância entre duas pessoas.', 
    'Deixe de lado as preocupações e seja feliz.',
    'Realize o óbvio, pense no improvável e conquiste o impossível.',
    'Acredite em milagres, mas não dependa deles.',
    'A maior barreira para o sucesso é o medo do fracasso.'
  ];

  useEffect(() => {
    verificarTempo();
    const timer = setInterval(verificarTempo, 1000);

    return () => clearInterval(timer);
  }, []);

  async function verificarTempo(){
    const ultimoHorario = await pegarHorario();

    const resultado = calcularTempoRestante(ultimoHorario);

    if(resultado.bloqueado){
      setPodeAbrir(false);
      setTempoRestante(resultado.tempo);
    } else {
      setPodeAbrir(true);
      setTempoRestante('');
    }
  }

  async function quebrarBiscoito(){

    if(!podeAbrir) return;

    const numeroAleatorio = Math.floor(Math.random() * frases.length);

    setTextoFrase('"' + frases[numeroAleatorio] + '"');
    setImg(require('../assets/biscoitoAberto.png'));
    setPodeAbrir(false);

    const agora = new Date().getTime();
    await salvarHorario(agora.toString());
  }

  return(
    <View style={styles.container}>

      <Image source={img} style={styles.img} />

      <Text style={styles.texto}>{textoFrase}</Text>

      {!podeAbrir && (
        <Text style={styles.timer}>
          Próximo biscoito em: {tempoRestante}
        </Text>
      )}

      <Botao 
        onPress={quebrarBiscoito}
        desabilitado={!podeAbrir}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },
  img:{
    width:250,
    height:250
  },
  texto:{
    fontSize:20,
    margin:30,
    textAlign:'center',
    color:'#dd7b22'
  },
  timer:{
    marginBottom:20,
    color:'#555'
  }
});