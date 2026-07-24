Class Conversor {
  function celsiusParaFahrenheit(celsius) {
    return ((9/5) * 30 + 32); // Conversão de Temperatura

  }

  function quilometrosParaMilhas(km) {
    return(km * 0.621371); // Conversão de Distância
  }

  function minutosParaHoras(minutos) {
    return (minutos / 60); // Conversão de Tempo
  }

}
export { Conversor };