import React from 'react'
import {  Text, StyleSheet,TouchableOpacity } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { Add } from 'iconsax-react-nativejs'

type Props = RouteType<'floatActionButton'>

const FloatActionButton: React.FC<Props> = (props) => {
    return (
        <TouchableOpacity {...props} style={styles.container}>
            <Add size={50} color='#ffffff'/>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:"#37d67a",
        padding:10,
        position: "absolute",
        bottom:30,
        right:30,
        borderRadius:100,
        width:80,
        height:80
    },
})

export default FloatActionButton
