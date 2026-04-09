import { StyleSheet, View } from 'react-native';
import DespesaSaida from '../components/despesa/DespesaSaida';

function DespesaRecentes() {
  // Função que verifica se a data está nos últimos 7 dias
  function filtrarUltimos7Dias(despesas) {
    const hoje = new Date();
    const seteDiasAtras = new Date();
    seteDiasAtras.setDate(hoje.getDate() - 7);
    
    return despesas.filter(despesa => {
      return despesa.data >= seteDiasAtras && despesa.data <= hoje;
    });
  }

  // Os mesmos dados de teste (Adicionei uma despesa com a data de "hoje" para você ver ela aparecendo no filtro!)
  const DUMMY_DESPESAS = [
    {
      id: '1',
      descricao: 'Conta de Luz',
      valor: 100.99,
      data: new Date(2025, 2, 11) 
    },
    {
      id: '2',
      descricao: 'Conta de Água',
      valor: 40.99,
      data: new Date(2025, 4, 10)
    },
    {
      id: '3',
      descricao: 'Lanche Universitário',
      valor: 15.50,
      data: new Date() // Pega a data e hora atual
    }
  ];

  return (
    <View style={styles.container}>
      {/* Passamos apenas as despesas filtradas para o componente */}
      <DespesaSaida 
        despesas={filtrarUltimos7Dias(DUMMY_DESPESAS)} 
        periodo="Últimos 7 dias"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});

export default DespesaRecentes;