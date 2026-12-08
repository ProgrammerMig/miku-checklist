import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const temas = {
    miku: {
        nome: 'Hatsune Miku',
        personagem: 'miku',
        fundo: '#252D31',
        overlay: '#252D31d9',
        cor1: '#4F9DB3',
        cor2: '#141C24',
        cor3: '#050D15',
        texto: '#FFF',

        neutra: require('../../assets/miku/miku-neutra.png'),
        feliz: require('../../assets/miku/miku-feliz.png'),
        triste: require('../../assets/miku/miku-triste.png'),

        tarefa: require('../../assets/miku/miku-tarefa.png'),
        menu: require('../../assets/miku/miku-menu.png'),
        bg: require('../../assets/miku/miku-bg.png'),

        frases: {
            neutra: [
                'Vamos dar o nosso melhor hoje ♪', 
                'A melodia perfeita nasce da coragem de ser quem você é!', 
                'Um passo de cada vez, no seu próprio ritmo.',
                '39 motivos para você não desistir!',
                'O mundo é meu!',
                'Miku dayo~ ♪'
            ],
            feliz: [
                'E a plateia vai ao delírio! Tarefa finalizada!',
                'Bravo! Mais uma tarefa concluída com sucesso ♪',
                'Mantenha o ritmo, você está indo muito bem!',
            ],
            triste: [
                'Eeh?!',
                'Esqueceu alguma coisa...?',
                'T-tudo bem então!',
            ],
            tarefa: [
                'O palco está montado. É a sua vez de brilhar!', 
                'Adicione um novo passo ao seu show...', 
                'O que vamos conquistar hoje?',
                'Escreva algo incrível para realizar...',
                'Escreva antes que a inspiração passe!',
                'Miku dayo~ ♪'
            ],
        }
    },
    teto: {
        nome: 'Kasane Teto',
        personagem: 'teto',
        fundo: '#312525',
        overlay: '#312525d9',
        cor1: '#B34F4F',
        cor2: '#241414',
        cor3: '#150505',
        texto: '#FFF',

        neutra: require('../../assets/teto/teto-neutra.png'),
        feliz: require('../../assets/teto/teto-feliz.png'),
        triste: require('../../assets/teto/teto-triste.png'),

        tarefa: require('../../assets/teto/teto-tarefa.png'),
        menu: require('../../assets/teto/teto-menu.png'),
        bg: require('../../assets/teto/teto-bg.png'),

        frases: {
            neutra: [
                'Bora fazer essas tarefas!', 
                'Essas tarefas não vão se completar sozinhas! hehe~', 
                'Prometo te dar uma baguete quando terminar todas!',
                'Eu... menti sobre a baguete, desculpa.',
                'Mão na massa! hehe~',
                'Teeeto~ ♪'
            ],
            feliz: [
                'Uuuu! Você é incrível!',
                'ISSO AI!',
                "Chequemate! você é bom nisso... ^^'",
            ],
            triste: [
                'Eeeh...?',
                'Poxa, eu já tava comemorando...',
                'Tudo bem... vou fingir que não fiquei triste.',
            ],
            tarefa: [
                'ARRASA NESSA! >:D', 
                'Se a vida te der tarefas... não.. faça uma limonada, não dá. hehe c:', 
                'Eu... menti sobre a baguete, desculpa.',
                'Xô preguiça! Manda ver, tõ torcendo por você!',
                'Teeeto~ ♪'
            ],
        }
    }
}

type TemaNome = keyof typeof temas;
const ThemeContext = createContext<any>(null);

const CHAVE_TEMA = '@meuapp:tema';

export function ThemeProvider({ children }: any){
    const [temaAtual, setTemaAtual] = useState<TemaNome>('miku');
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function carregarTema() {
            try {
                const temaSalvo = await AsyncStorage.getItem(CHAVE_TEMA);

                if(temaSalvo === 'miku' || temaSalvo === 'teto'){
                    setTemaAtual(temaSalvo);
                }
            } catch (erro) {
                console.log('Erro ao carregar o tema', erro);
            } finally {
                setCarregando(false);
            }
        }

        carregarTema();
    }, []);

    useEffect(() => {
        if(carregando) return;
        async function salvarTema() {
            try {
                await AsyncStorage.setItem(CHAVE_TEMA, temaAtual);
            } catch (erro) {
                console.log('Erro ao salvar o tema', erro);
            }
        }

        salvarTema();
    }, [temaAtual, carregando]);

    return (
        <ThemeContext.Provider value={{
            tema: temas[temaAtual],
            temas,
            temaAtual,
            setTemaAtual,
            carregando,
        }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}