import React from 'react'
import { View, Text, ActivityIndicator } from 'react-native'
import SignIn from './signIn'

const StartPage = () => {
    return (
        <View className="flex-1">
            <SignIn />
        </View>
    )
}

export default StartPage