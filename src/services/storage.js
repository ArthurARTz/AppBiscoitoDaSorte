import AsyncStorage from '@react-native-async-storage/async-storage';

export async function salvarHorario(valor){
  await AsyncStorage.setItem('ultimo_biscoito', valor);
}

export async function pegarHorario(){
  return await AsyncStorage.getItem('ultimo_biscoito');
}