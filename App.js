import React, { useState } from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Image, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fortunes } from './src/fortunePhrases'

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [cookieImg, setCookieImg] = useState(require('./src/images/biscoito.png'))
  const [phrase, setPhrase] = useState('')

  function brakeCookie() {
    const randomPhrase = Math.floor(Math.random() * fortunes.length);
    setPhrase(String(fortunes[randomPhrase]))
    setCookieImg(require('./src/images/biscoitoAberto.png'))

    setTimeout(() => {
      setPhrase('')
      setCookieImg(require('./src/images/biscoito.png'))
    }, 5000);
  }

  function resetCookie() {
    setPhrase('')
    setCookieImg(require('./src/images/biscoito.png'))
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Image 
        source={cookieImg}
        style={styles.cookie}
        />
      
        <Text style={styles.phrase}>{phrase.length === 0 ? '' : `"${phrase}"`}</Text>

        <TouchableOpacity style={styles.btn} onPress={brakeCookie}>
          <View style={styles.btnArea}>
            <Text style={styles.btnText}>Quebrar biscoito</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.btn, { marginTop: 15, borderColor: '#121212' }]}
          onPress={resetCookie}
        >
          <View style={styles.btnArea}>
            <Text style={[styles.btnText, { color: '#121212' }]}>Reiniciar biscoito</Text>
          </View>
        </TouchableOpacity>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  cookie: {
    width: 230,
    height: 230
  },
  phrase: {
    fontSize: 20,
    color: '#dd7b22',
    margin: 30,
    fontStyle: 'italic',
    textAlign: 'center'
  },
  btn: {
    width: 230,
    height: 50,
    borderColor: '#dd7b22',
    borderWidth: 2,
    borderRadius: 25
  },
  btnArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  btnText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#dd7b22'
  }
})

export default App;
