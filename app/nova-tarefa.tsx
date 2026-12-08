import {View, Text, TextInput, StyleSheet, Image, Pressable, TouchableOpacity, ImageBackground, } from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';

import { useTheme } from '../contexts/theme-context';

export default function NovaTarefa() {
  // Tema
  const { tema } = useTheme();


  const [tarefa, setTarefa] = useState('');
  const [nota, setNota] = useState('');
  const [prior, setPrior] = useState('');

  /* Frases da Miku */
  const [newQuote] = useState(() => {
      const quote = tema.frases['tarefa'];

      return quote[Math.floor(Math.random() * quote.length)];
  });

  function salvarTarefa() {
    if (!tarefa.trim()) {
      return;
    }
    router.replace({
      pathname: '/',
      params: {
        novaTarefa: tarefa.trim(),
        novaNota: nota.trim(),
        novaPrior: prior.trim(),
      },
    });
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      padding: 20,
      backgroundColor: tema.fundo,
    },
    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: tema.overlay,
    },
    mascot:{
      width: 205,
      height: 205,
      backgroundColor: tema.cor3,
    },
    iconeContainer: {
      alignItems: 'center',
      marginBottom: 10,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#ffffff',
      textAlign: 'center',
      marginBottom: 8,
    },
    quote: {
      fontSize: 15,
      color: '#969696',
      textAlign: 'center',
      marginBottom: 25,
    },
    input: {
      backgroundColor: tema.cor3,
      color: '#969696',
      fontStyle: 'italic',
      borderRadius: 8,
      padding: 14,
      fontSize: 16,
      marginTop: 10,
      marginBottom: 25,
      zIndex: 5,
    },
    contador: {
      color: '#ffffff',
      fontSize: 22,
      fontWeight: 'bold',
      textAlign: 'right',
    },
    prioridade: {
      flexDirection: 'row',
      justifyContent: 'center',
      width: '100%',
      marginBottom: 25,
      gap: 10,
    },
    botaoPrior: {
      backgroundColor: tema.cor3,
      justifyContent: 'center',
      borderWidth: 2,
      borderRadius: 30,
      marginTop: 10,
      width: '32%',
      height: 45,
      padding: 5,
    },
    textoPrior: {
      color: '#fff',
      alignSelf: 'center',
      fontSize: 16,
      fontWeight: 'bold',
    },
    alta: {
      borderColor: '#D00000',
    },
    selectAlta: {
      backgroundColor: 'rgb(61, 0, 0)',
      borderColor: '#FF3333',
    },
    media: {
      borderColor: '#D6D000',
    },
    selectMedia: {
      backgroundColor: 'rgb(60, 58, 0)',
      borderColor: '#FFFF33',
    },
    baixa: {
      borderColor: '#00B32D',
    },
    selectBaixa: {
      backgroundColor: 'rgb(0, 63, 16)',
      borderColor: '#00FF44',
    },
    botaoSalvar: {
      backgroundColor: tema.cor1,
      borderRadius: 8,
      paddingVertical: 14,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    botaoTexto: {
      color: '#fff',
      fontWeight: 'bold',
    },
  });

  return (
    <ImageBackground style={styles.container} source={tema.bg} resizeMode='repeat'>
      <View style={styles.overlay}></View>
      {/* ÍCONE */}
      <View style={styles.iconeContainer}>
        <Image 
        source={tema.tarefa}
        style={styles.mascot}
        />
      </View>

      {/* TÍTULO */}
      <Text style={styles.title}>Criação de nova tarefa</Text>

      {/* Quote */}
      <Text style={styles.quote}>
        "{newQuote}"
      </Text>

      {/* CAMPO DE TEXTO */}
      <View style={{flexDirection: 'row', gap: 5}}>
        <Text style={{
          fontSize: 22, 
          fontWeight: 'bold', 
          marginBottom: 5, 
          color: '#fff'
        }}>
          Nome da sua tarefa</Text>
        <Text style={{
          fontSize: 22, 
          fontWeight: 'bold', 
          marginBottom: 5, 
          color: '#ff0000'
        }}>
          *</Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Insira o nome da sua nova tarefa aqui..."
        value={tarefa}
        onChangeText={setTarefa}
      />

      {/* NOTA */}
      <View style={{flexDirection: 'row', gap: '82%'}}>
        <Text style={{
          fontSize: 22, 
          fontWeight: 'bold',  
          color: '#fff'
        }}>
          Nota
        </Text>
        <Text style={styles.contador}>
          {nota.length}/70
        </Text>
      </View>
      <TextInput
        style={styles.input}
        placeholder="Informações adicionais para esta tarefa..."
        value={nota}
        onChangeText={setNota}
        multiline
        textAlignVertical="top"
        maxLength={70}
        
      />
    
      
      {/* PRIORIDADE */}
      <Text style={{
          fontSize: 22, 
          fontWeight: 'bold',  
          color: '#fff'
        }}>Prioridade
      </Text>
      <View style={styles.prioridade}>
        {/* Prioridade Alta */}
        <Pressable
          onPress={() => setPrior('Alta')}
          style={[
            styles.botaoPrior,
            styles.alta,
            prior === 'Alta' && styles.selectAlta
          ]}>
            <Text style={styles.textoPrior}>Alta</Text>
        </Pressable>

        {/* Prioridade Média */}
        <Pressable
          onPress={() => setPrior('Media')}
          style={[
            styles.botaoPrior,
            styles.media,
            prior === 'Media' && styles.selectMedia
          ]}>
            <Text style={styles.textoPrior}>Média</Text>
        </Pressable>

        {/* Prioridade Baixa */}
        <Pressable
          onPress={() => setPrior('Baixa')}
          style={[
            styles.botaoPrior,
            styles.baixa,
            prior === 'Baixa' && styles.selectBaixa
          ]}>
            <Text style={styles.textoPrior}>Baixa</Text>
        </Pressable>
      </View>

      {/* BOTÃO SALVAR */}
      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarTarefa}>
        <Text style={styles.botaoTexto}>CRIAR</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}