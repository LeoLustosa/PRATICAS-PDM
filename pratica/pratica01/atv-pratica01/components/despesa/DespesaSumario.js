import { StyleSheet, Text, View } from 'react-native';

function DespesaSumario({ despesas, periodo }) {
  // Faz a soma de todos os valores das despesas
  const somaDespesas = despesas.reduce((total, despesa) => {
    return total + despesa.valor;
  }, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.periodo}>{periodo}</Text>
      <Text style={styles.valor}>R$ {somaDespesas.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#e6e6fa',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  periodo: { fontSize: 16, fontWeight: 'bold', color: '#4b0082' },
  valor: { fontSize: 16, fontWeight: 'bold', color: '#4b0082' }
});

export default DespesaSumario;