import {View, Text,StyleSheet,Image,ImageSourcePropType,TouchableOpacity,
ScrollView,} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../contexts/theme-context';

export default function Menu(){
    const { tema, temas, temaAtual, setTemaAtual } = useTheme();
    const {tarefasConcluidas, totalTarefas} = useLocalSearchParams();

    // Tema
    const temaContrario = temaAtual === 'miku' 
        ? temas.teto 
        : temas.miku;

    const styles = StyleSheet.create({
        container:{
            flex: 1,
            padding: 20,
            backgroundColor: tema.cor2,
        },
        tags: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 15,
            gap: 15,
            height: 50,
        },
        total: {
            width: '48%',
            height: 50,
            borderRadius: 30,
            backgroundColor: '#efefef',
            justifyContent: 'center',
            alignItems: 'flex-start',
        },
        done: {
            width: '48%',
            height: 50,
            borderRadius: 30,
            backgroundColor: tema.cor1,
            justifyContent: 'center',
            alignItems: 'flex-start',
        },
        divisor: {
            height: 5,
            width: '100%',
            backgroundColor: tema.cor3,
            marginBottom: 30,
            marginTop: 30,
        },
        buttons:{
            width: '100%',
            height: "auto",
            flexDirection: 'column',
            gap: 10,
        },

        tetoTheme:{
            backgroundColor: temaContrario.cor1,
            fontWeight: 'bold',
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            color: '#fff',

            borderRadius: 10,
            width: '100%',
            height: 50,
            padding: 5,
            gap: '33%',
        },
        listbtn:{
            backgroundColor: tema.cor1,
            fontWeight: 'bold',
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            color: '#fff',

            borderRadius: 10,
            width: '100%',
            height: 50,
            padding: 5,
            gap: '33%',
        },
        mascot:{
            width: 205,
            height: 205,
            backgroundColor: tema.cor3,
            top: '34%'
        },
    });

    return(
        <View style={styles.container}>
            <Text style={{
                color: '#fff', 
                fontSize:30, fontWeight: 'bold'}}>
                Menu
            </Text>
            <View style={styles.tags}>
                <View style={styles.total}>
                    <Text
                    style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginLeft: 20}}
                    >{totalTarefas} tarefas no total</Text>
                </View>
                <View style={styles.done}>
                    <Text
                    style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginLeft: 20, color: '#fff'}}
                    >{tarefasConcluidas} tarefas concluídas</Text>
                </View>
            </View>

            <View style={styles.divisor} />

            <View style={styles.buttons}>
                <TouchableOpacity style={styles.tetoTheme}
                onPress={() => setTemaAtual(
                    temaAtual === 'miku' ? 'teto' : 'miku'
                )}>
                    <Text style={{color: '#fff', fontWeight: 700, fontSize: 20,}}>
                        {temaAtual === 'miku' ? 'Mudar para Teto' : 'Mudar para Miku'}
                    </Text>
                    <Text style={{fontStyle: 'italic', color: '#241414', fontWeight: 'light', fontSize: 20}}>
                        {temaAtual === 'miku' ? 'Sua Utauloid favorita!' : 'Sua Vocaloid favorita!'}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.listbtn} onPress={() => router.push('/nova-tarefa')}>
                    <Text style={{color: '#fff', fontWeight: 700, fontSize: 20,}}>Nova tarefa</Text>
                    <Text style={{fontStyle: 'italic', color: '#141C24', fontWeight: 'light', fontSize: 20}}>
                        Mais uma não faz mal... né?</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.listbtn}>
                    <Text style={{color: '#fff', fontWeight: 700, fontSize: 20,}}>Feedback</Text>
                    <Text style={{fontStyle: 'italic', color: '#141C24', fontWeight: 'light', fontSize: 20}}>
                        Sua opinião nos ajuda muito!</Text>
                </TouchableOpacity>
            </View>

            <Image source={tema.menu} style={styles.mascot}/>
        </View>
    );
}