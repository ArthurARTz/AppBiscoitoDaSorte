export async function buscarFrase(){
  try {
    const response = await fetch('https://api.adviceslip.com/advice');
    const data = await response.json();

    return data.slip.advice;
  } catch (error) {
    return 'Erro ao buscar frase 😢';
  }
}