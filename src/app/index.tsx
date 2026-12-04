
import {
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

function Inicio() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Bem-vindo ao cinermarks!
      </Text>
    </View>
  );
}

function Detalhes() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Indiana Jones</Text>

      <Image
        source={{
          uri: 'https://wp.ufpel.edu.br/empauta/files/2023/07/Imagem1-1.jpg'
        }}
        style={styles.imagem}
      />

      <Text style={styles.texto}>
        Indiana Jones é um filme de aventura e ação
        dirigido por Steven Spielberg, lançado em 1981.
        O filme segue as aventuras do arqueólogo e
        aventureiro Indiana Jones, interpretado por
        Harrison Ford, enquanto ele busca artefatos
        históricos e enfrenta vilões em aventuras
        ao redor do mundo.
      </Text>
    </View>
  );
}

function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Sobre o cinemarks
      </Text>

      <Text style={styles.texto}>
        Data da versão: 03/12/2026
      </Text>

      <Text style={styles.texto}>
        Versão: 1
      </Text>

      <Text style={styles.texto}>
        Por Santarem e Chat Gepetelson
      </Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="Início"
          component={Inicio}
        />

        <Tab.Screen
          name="Detalhes"
          component={Detalhes}
        />

        <Tab.Screen
          name="Sobre"
          component={Sobre}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
  },

  titulo: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  texto: {
    fontSize: 17,
    textAlign: 'center',
    marginTop: 15,
  },

  imagem: {
    width: 220,
    height: 320,
    resizeMode: 'cover',
    borderRadius: 10,
  },
});
