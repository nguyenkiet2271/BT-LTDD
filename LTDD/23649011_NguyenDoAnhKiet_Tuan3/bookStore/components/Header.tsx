import { View, Text,StyleSheet,Pressable,Image} from 'react-native'
import React from 'react'
import Fontisto from '@expo/vector-icons/Fontisto';
import Ionicons from '@expo/vector-icons/Ionicons';

const Header = () => {
  return (
    <View style={styles.container}>
      <View>
        <Image 
        source={require('../assets/sach.png')} 
        style={styles.logo}
        />
      </View>
      <View style={styles.rightContainer}>
        <Pressable>
        <Ionicons name="search" size={24} color="white" />
        </Pressable>
        <Pressable>
        <Ionicons name="cart-outline" size={24} color="white" />

        </Pressable>
      
      

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: 'indigo',
        height: 56,
        width:"100%",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding:16
    },
    rightContainer:{
        flexDirection: 'row',
        gap:20,
        alignItems: 'center'

    },
    logo:{
        width: 100,
        height: 40,
        resizeMode: 'contain'
    }


})


export default Header