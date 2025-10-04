
import React, { Children } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native'

const CustomKeyboardView = ({ children, inChat }) => {

    let kavConfig = {}
    let ScrollViewConfig = {}
    const ios = Platform.OS == 'ios'
    if(inChat){
        kavConfig = {keyboardVerticalOffset : 90}
        ScrollViewConfig = {contentContainerStyle : {flex : 1}}
    }
    return (
        <KeyboardAvoidingView
            behavior={ios ? 'padding' : 'height'}
            style={{ flex: 1 }}
            {...kavConfig}
        >
            <ScrollView
                style={{flex : 1}}
                bounces={false}
                showsVerticalScrollIndicator={false}
                {...ScrollViewConfig}
            >
                {
                    children
                }
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default CustomKeyboardView