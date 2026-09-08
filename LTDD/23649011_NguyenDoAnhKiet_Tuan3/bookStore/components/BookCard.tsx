import { View, Text,StyleSheet,Image } from 'react-native'
import React from 'react'

const BookCard = () => {
  return (
    <View style={styles.container}>
        <View>
        <Image 
        source={require('../assets/anhbia.png')} 
        style={styles.anhbia}
        />
        </View>
        <View style={styles.rigthContainer}>
            <Text>Sach</Text>
            <Text>Anh Kiet</Text>
            <Text>25000 Dong</Text>
        </View>
      
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10

    },
    rigthContainer:{
            
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginLeft: 10,

    },
    anhbia:{
            
            width: 80,
            height: 110,
            resizeMode: 'contain',
            borderRadius: 5
    }
})

export default BookCard