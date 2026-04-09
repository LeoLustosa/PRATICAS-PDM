import { StyleSheet, View } from 'react-native';
import DespesaSaida from '../components/despesa/DespesaSaida';

function TodasDespesas() {
  // Agora a lista está igualzinha à da outra tela!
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
      <DespesaSaida despesas={DUMMY_DESPESAS} periodo="Total" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }
});

export default TodasDespesas;