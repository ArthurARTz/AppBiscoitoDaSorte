export function calcularTempoRestante(ultimoHorario) {
  const seisHoras = 6 * 60 * 60 * 1000;

  if (!ultimoHorario) {
    return { bloqueado: false };
  }

  const agora = new Date().getTime();
  const diferenca = agora - parseInt(ultimoHorario);

  if (diferenca < seisHoras) {
    const restante = seisHoras - diferenca;

    const horas = Math.floor(restante / (1000 * 60 * 60));
    const minutos = Math.floor((restante % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((restante % (1000 * 60)) / 1000);

    return {
      bloqueado: true,
      tempo: `${horas}h ${minutos}m ${segundos}s`,
    };
  }

  return { bloqueado: false };
}
