import { Pressable, StyleSheet, Text, View } from 'react-native';

// Função para formatar a data bonitinha (Dia/Mês/Ano)
function getDataFormatada(data) {
  return data.getDate() + '/' + (data.getMonth() + 1) + '/' + data.getFullYear();
}

function DespesaItem({ item }) {
  return (
    <Pressable>
      <View style={styles.itemContainer}>
        <View style={styles.itemText}>
          <Text>{getDataFormatada(item.data)}</Text>
        </View>
        <View style={styles.itemText}>
          <Text style={styles.descricao}>{item.descricao}</Text>
        </View>
        <View style={styles.itemValor}>
          <Text style={styles.valor}>R$ {item.valor.toFixed(2)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#f5f5f5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 8,
    elevation: 2, // Sombra no Android
  },
  itemText: { flex: 1 },
  itemValor: { backgroundColor: '#fff', padding: 5, borderRadius: 5, justifyContent: 'center' },
  descricao: { fontWeight: 'bold' },
  valor: { fontWeight: 'bold', color: '#4b0082' }
});

export default DespesaItem;