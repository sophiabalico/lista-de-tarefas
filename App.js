import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'react-native-web';


export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);


  // Busca as tarefas salvas ao iniciar o app
  useEffect(() => {
    async function buscarTarefas() {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      if (tarefasSalvas) {
        setTarefas(JSON.parse(tarefasSalvas));
      }
    }
    buscarTarefas();
  }, []);


  // Salva uma nova tarefa
  const adicionarTarefa = async () => {
    if (tarefa === '') {
      alert('Digite uma tarefa primeiro!');
      return;
    }
    const novaLista = [...tarefas, tarefa];
    await AsyncStorage.setItem('tarefas', JSON.stringify(novaLista));
    setTarefas(novaLista);
    setTarefa('');
    alert('Tarefa adicionada com sucesso!');
  };


  // Exclui uma tarefa específica
  const excluirTarefa = async (index) => {
    const novaLista = tarefas.filter((_, i) => i !== index);
    await AsyncStorage.setItem('tarefas', JSON.stringify(novaLista));
    setTarefas(novaLista);
  };


  // Limpa todas as tarefas
  const limparTudo = async () => {
    Alert.alert(
      'Confirmação',
      'Tem certeza que deseja apagar todas as tarefas?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sim',
          onPress: async () => {
            await AsyncStorage.removeItem('tarefas');
            setTarefas([]);
          },
        },
      ]
    );
  };


  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.titulo}>Lista de Tarefas 📝</Text>


      {/* Campo para digitar nova tarefa */}
      <TextInput
        style={styles.input}
        placeholder="Digite uma nova tarefa"
        value={tarefa}
        onChangeText={setTarefa}
      />
      <Button title="Adicionar ➕" color={"#A020F0"} onPress={adicionarTarefa} />


      {/* Lista de tarefas */}
      {tarefas.length > 0 ? (
        <FlatList
          data={tarefas}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.tarefaContainer}>
              <Text style={styles.tarefaTexto}>{item}</Text>
              <TouchableOpacity onPress={() => excluirTarefa(index)}>
                <Text style={styles.excluirTexto}>Excluir 🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      ) : (
        <Text style={styles.mensagem}>Nenhuma tarefa adicionada ainda.</Text>
      )}


      {/* Botão para limpar tudo */}
      {tarefas.length > 0 && (
        <Button title="Limpar Tudo 🗑️" color="#A020F0" onPress={limparTudo} />
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    paddingTop: 50,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    textTransform: 'uppercase',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color: '#333',
  },

  tarefaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    backgroundColor: '#f1f1f1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },

  tarefaTexto: {
    fontSize: 18,
    fontWeight: '500',
  },

  excluirTexto: {
    color: '#A020F0',
    fontWeight: 'bold',
    fontSize: 16,
  },

  mensagem: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: '#888',
  },

  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  botao: {
    flex: 1,
    marginHorizontal: 5,
  },
});


