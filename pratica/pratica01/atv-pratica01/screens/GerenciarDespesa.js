import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

function GerenciarDespesa() {
  // Hooks para guardar o que o usuário digita
  const [data, setData] = useState(new Date());
  const [valor, setValor] = useState('');
  const [descricao, setDescricao] = useState('');
  const [showPicker, setShowPicker] = useState(false);

  // Lida com a escolha da data no calendário
  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || data;
    setShowPicker(false);
    setData(currentDate);
  };

  // Lida com o valor numérico (troca vírgula por ponto e limita casas decimais)
  const handleChangeValor = (text) => {
    const cleanText = text.replace(',', '.');
    const match = cleanText.match(/^\d*\.?\d{0,2}$/);
    if (match) {
      setValor(cleanText);
    }
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput 
          style={styles.input} 
          maxLength={20}
          value={descricao} 
          onChangeText={setDescricao} 
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Valor da Despesa</Text>
        <TextInput 
          style={styles.input}
          keyboardType="decimal-pad" 
          maxLength={10}
          value={valor} 
          onChangeText={handleChangeValor} 
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Data da Despesa</Text>
        {/* Usamos o Pressable para abrir o calendário ao clicar na data */}
        <Pressable onPress={() => setShowPicker(true)} style={styles.input}>
          <Text>{data.toLocaleDateString('pt-BR')}</Text>
        </Pressable>
        
        {showPicker && (
          <DateTimePicker 
            value={data} 
            mode="date"
            display="default" 
            onChange={onChange}
          />
        )}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20,
  },
  inputContainer: {
    marginHorizontal: 4,
    marginVertical: 10, 
  },
  label: {
    fontSize: 12,
    marginBottom: 4,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#fff'
  }
});

export default GerenciarDespesa;