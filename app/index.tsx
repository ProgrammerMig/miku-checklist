import {View, Text, StyleSheet, Image, ImageBackground, ImageSourcePropType, TouchableOpacity, ScrollView,} from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { NativeUIProvider, ProgressBar } from '@polprog/native-ui';

import { useTheme } from '../contexts/theme-context'

export default function HomeScreen() {
  // Tema
  const { tema, temaAtual, carregando } = useTheme();

  /* Emoções das personagens */
  const neutra = tema.neutra;
  const feliz = tema.feliz;
  const triste = tema.triste;

  /* Frases das personagens */
  function escolherFrase(tipo: 'neutra' | 'feliz' | 'triste'){
    const frases = tema.frases?.[tipo];

    if(!frases || frases.length === 0){
      return "O que vamos fazer hoje?";
    }
    const index = Math.floor(Math.random() * frases.length);

    return frases[index];
  }

  // Estados da personagem
  const [frase, setFrase] = useState('');
  const [char, setChar] = useState<ImageSourcePropType>(neutra);

  /* Timer */
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Atualiza o personagem corretamente
  useEffect(() => {
    if (carregando) return;

    if(timerRef.current){
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setChar(tema.neutra);
    setFrase(escolherFrase('neutra'));
    
  }, [temaAtual, carregando]);

  // Reseta o timer ao sair da página
  useEffect(() => {
    return () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };
  }, []);

  

  const [tarefas, setTarefas] = useState([
    {
      id: 1,
      texto: 'Fazer o almoço',
      nota: 'Mamãe pediu pra fazer frango empanado e mais macarrão.',
      prior: 'Alta',
      concluida: false,
    },
    {
      id: 2,
      texto: 'Tirar o lixo',
      nota: 'Não esquecer de tirar o lixo de todos os banheiros e do quintal.',
      prior: 'Media',
      concluida: false,
    },
    {
      id: 3,
      texto: 'Dar banho no cachorro',
      nota: '',
      prior: 'Baixa',
      concluida: false,
    },
  ]);

  const { novaTarefa } = useLocalSearchParams<{ novaTarefa?: string }>();
  const { novaNota } = useLocalSearchParams<{ novaNota?: string }>();
  const { novaPrior } = useLocalSearchParams<{ novaPrior?: string }>();

  useEffect(() => {
    if (novaTarefa) {
      const nova = {
        id: Date.now(),
        texto: String(novaTarefa),
        nota: String(novaNota),
        prior: String(novaPrior),
        concluida: false,
      };

      setTarefas((tarefasAtuais) => [...tarefasAtuais, nova]);

      // Limpa apenas o parâmetro da rota sem recarregar a tela
      router.setParams({ novaTarefa: '' });
    }
  }, [novaTarefa]);

  /* Função que muda a expressão da Miku */
  function mudarExpressao(expressao: 'feliz' | 'triste'){
    if (timerRef.current){
      clearTimeout(timerRef.current);
    }

    setChar(tema[expressao]);
    setFrase(escolherFrase(expressao));

    timerRef.current = setTimeout(() => {
      setChar(neutra);
      setFrase(escolherFrase('neutra'));

      timerRef.current = null;
    }, 2000)
  }

  /* Prioridade da tarefa */
  const getPriorIcon = (prioridade: string | undefined) => {
    switch(prioridade) {
      case 'Alta':
        return 'alert-circle-outline';
      case 'Media':
        return 'minus-circle-outline';
      case 'Baixa':
        return 'arrow-down-drop-circle-outline';
      default:
        return 'help-circle-outline';
    }
  };

  const getPriorColor = (prioridade: string | undefined) => {
      switch (prioridade) {
          case 'Alta':
              return '#FF4545';

          case 'Media':
              return '#E6D52A';

          case 'Baixa':
              return '#32CD50';

          default:
              return '#aeaeae';
      }
  };

  /* Função que concluí a tarefa */
  function concluirTarefa(id: number) {
    const tarefaAlvo = tarefas.find((item) => item.id === id);
    if (tarefaAlvo) {
      const concluir = !tarefaAlvo.concluida;
      mudarExpressao(
        concluir ? 'feliz' : 'triste'
      );
    }

    setTarefas(
      tarefas.map((item) =>
        item.id === id ? { ...item, concluida: !item.concluida } : item
      )
    );
  }
  /* Função que apaga a tarefa */
  function excluirTarefa(id: number) {
    setTarefas(tarefas.filter((item) => item.id !== id));
  }
  const tarefasConcluidas = tarefas.filter((item) => item.concluida).length;

  // Stylesheet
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

    // Cabeçalho
    header: {
      width: '100vw',
      height: 64,
      backgroundColor: tema.cor2,
      flexDirection: 'row',
      justifyContent: 'space-between',

      marginBottom: 20,
      marginLeft: -20,
      marginTop: -20
    },
    menubtn: {
      width: 50,
      height: 50,
      backgroundColor: tema.cor3,
      borderRadius: 7,
      marginLeft: 15,
      marginTop: 5,
    },

    // Informações
    mascot:{
      width: 205,
      height: 205,
      backgroundColor: tema.cor3,
    },
    rightinfo: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: 5,
      marginBottom: 6,
      maxWidth: '77%',
      minWidth: '53%',
      width: 'auto',
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#fff',
    },
    greeting: {
      fontSize: 22,
      color: '#fff',
    },
    quote: {
      fontSize: 18,
      fontStyle: 'italic',
      width: 350,
      color: '#969696',
      marginTop: 0,
    },
    divisor: {
      height: 5,
      width: '100%',
      backgroundColor: tema.cor2,
      marginBottom: 15,
      marginTop: 15,
    },
    botaoAdicionar: {
      backgroundColor: tema.cor1,
      borderRadius: 8,
      width: '100%',
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginTop: 20,
    },
    botaoAdicionarTexto: {
      color: '#fff',
      fontWeight: 'bold',
      marginLeft: 8
    },

    // Lista de tarefas
    itemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: tema.cor3,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 12,
      marginBottom: 8,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 3,
      shadowOffset: { width: 0, height: 1 },
      elevation: 1,
    },
    itemTexto: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    item: {
      fontSize: 16,
      color: '#fff',
      flexShrink: 1,
    },
    nota: {
      color: '#969696',
      fontSize: 16,
      fontStyle: 'italic',
    },
    itemConcluido: {
      textDecorationLine: 'line-through',
      color: '#9e9e9e',
    },
    vazioContainer: {
      alignItems: 'center',
      marginTop: 30,
    },
    vazioTexto: {
      color: '#9e9e9e',
      marginTop: 8,
    },
  });


  return (
    <NativeUIProvider>
    <ImageBackground source={tema.bg} style={styles.container} resizeMode='repeat'>
      <View style={styles.overlay}></View>

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menubtn}
          onPress={() => router.push({
            pathname: '/menu',
            params: { tarefasConcluidas, totalTarefas: tarefas.length }
            })}>
          <MaterialCommunityIcons name="menu" size={50} color="#fff" />
        </TouchableOpacity>
        <View style={{
          width: '45%', height: 32, 
          borderWidth: 6, borderColor: tema.cor3, borderRadius: 30,
          marginTop: 15, marginRight: 15,}}>
          <ProgressBar value={tarefasConcluidas/tarefas.length}
        style={{width: '100%', backgroundColor: tema.cor3}}
        color={tema.cor1} height={20}/>
        </View>

        
      </View>

      <View>
        {/* Título */}
        <View style={{flexDirection: 'row', gap: 15}}>
          <Image 
            source={char}
            style={styles.mascot}
          />
          <View style={styles.rightinfo}>
            <Text style={styles.title}>
              {temaAtual === 'miku' ? 'Miku Checklist' : 'Teto Checklist'}
            </Text>
            <Text style={styles.greeting}>Bom dia, Carolina!</Text>
            <Text style={styles.quote}>"{frase}"</Text>

            {/* Botão Nova Tarefa */}
            <TouchableOpacity
              style={styles.botaoAdicionar}
              onPress={() => router.push('/nova-tarefa')}
            >
              <Ionicons
                name="add-circle"
                size={20}
                color="#fff"
                style={{ marginLeft: 20}}
              />
              <Text style={styles.botaoAdicionarTexto}>NOVA TAREFA</Text>
            </TouchableOpacity>
          </View>

        </View>

      </View>

      <View style={styles.divisor} />

      {/* Lista de tarefas */}
      <ScrollView>
        {tarefas.length === 0 && (
          <View style={styles.vazioContainer}>
            <Ionicons name="happy-outline" size={40} color="#bdbdbd" />
            <Text style={styles.vazioTexto}>Nenhuma tarefa por aqui!</Text>
          </View>
        )}

        {tarefas.map((item) => (
          <View key={item.id} style={styles.itemContainer}>
            <TouchableOpacity
              style={styles.itemTexto}
              onPress={() => concluirTarefa(item.id)}
            >
              <Ionicons
                name={item.concluida ? 'checkmark-circle' : 'ellipse-outline'}
                size={22}
                color={item.concluida ? tema.cor1 : tema.cor1}
                style={{ marginRight: 15 }}
              />

              {/* Nome da tarefa e a Nota */}
              <View
              style={{
                width: '70%',
              }}>
                <Text style={[styles.item, item.concluida && styles.itemConcluido,]}>
                  {item.texto}
                </Text>
                <Text style={[styles.nota]}>
                  {item.nota}
                </Text>
              </View>
            </TouchableOpacity>

            <MaterialCommunityIcons
                name={getPriorIcon(item.prior)}
                color={getPriorColor(item.prior)}
                style={{marginRight: 15}}
                size={22}
            />

            <TouchableOpacity onPress={() => excluirTarefa(item.id)}>
              <Ionicons name="trash-outline" size={20} color="#e53935" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </ImageBackground>
    </NativeUIProvider>
  );
}

