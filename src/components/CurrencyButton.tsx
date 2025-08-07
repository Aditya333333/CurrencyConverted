import { StyleSheet, Text, View } from 'react-native'
import React, { JSX } from 'react'
import { PropsWithChildren } from 'react'


type CurrencyButton = PropsWithChildren<{
    name: string;
    flag: string;
}>
const CurrencyButton = (props: CurrencyButton): JSX.Element => {
    return (
        <View style={styles.buttonContainer}>
            <Text style={styles.flag}>{props.flag}</Text>
            <Text style={styles.Country}>{props.name}</Text>

        </View>
    )
}

const styles = StyleSheet.create({
    buttonContainer: {
        alignItems: 'center'
    },
    flag: {
        fontSize: 28,
        color: "#ffffff",
        marginBottom: 3
    },
    Country: {
        fontSize: 16,
        color: "#2d3436",
         marginBottom: 1
    }

})
export default CurrencyButton