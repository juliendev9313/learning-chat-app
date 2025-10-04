import { View, Text, StatusBar, StyleSheet, Image, TextInput, TouchableOpacity, Pressable, Alert } from 'react-native'
import React, { useState } from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Octicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import Loading from '../components/loading';
import CustomKeyboardView from '../components/CustomKeyboardView';
import { useAuth } from '../context/authContext';
import { auth } from '../firebaseConfig';

export default function SignIn() {

    const router = useRouter()
    const emailRef = useRef("")
    const passwordRef = useRef("")
    const [loading, setLoading] = useState(false)
    const {login} = useAuth()

    const handleLogin = async () => {
        if (!emailRef.current || !passwordRef.current) {
            Alert.alert('Sign In', "Please, fill all the fields")
            return;
        }

        //Login process
        setLoading(true)
        const response = await login(emailRef.current, passwordRef.current)
        setLoading(false)
        console.log('sign in response :>> ', response);
        if(!response.success){
            Alert.alert('Sign In', response.msg)
        }
    }

    return (
        <CustomKeyboardView>
            <StatusBar style="dark" />
            <View style={{ paddingTop: hp(8), paddingHorizontal: wp(5) }} className="flex-1 gap-12">
                {/* signIn image */}
                <View className="items-center">
                    <Image
                        style={{ height: hp(25) }}
                        source={require('../assets/images/login.png')}
                        resizeMode='contain'
                    />
                </View>

                <View className="gap-10">
                    <Text
                        style={{ fontSize: hp(4) }}
                        className="font-bold tracking-wider text-center text-neutral-80">
                        Sign In
                    </Text>
                    <View className="gap-4">
                        <View style={{ height: hp(7) }} className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl">
                            <Octicons name="mail" size={hp(2.7)} color="gray" />
                            <TextInput
                                onChangeText={value => emailRef.current = value}
                                style={{ fontSize: hp(2) }}
                                className="flex-1 font-semibold text-neutral-700"
                                placeholder='Email adress'
                                placeholderTextColor="Gray"
                            />
                        </View>
                        <View className="gap-3">
                            <View style={{ height: hp(7) }} className="flex-row gap-4 px-4 bg-neutral-100 items-center rounded-xl">
                                <Octicons name="lock" size={hp(2.7)} color="gray" />
                                <TextInput
                                    onChangeText={value => passwordRef.current = value}
                                    style={{ fontSize: hp(2) }}
                                    className="flex-1 font-semibold text-neutral-700"
                                    placeholder='Password'
                                    secureTextEntry
                                    placeholderTextColor="Gray"
                                />
                            </View>
                            <Text style={{ fontSize: hp(1.8) }} className=" text-semibold text-right text-neutral-500 ">Forgot password ?</Text>
                        </View>
                        <View>
                            {
                                loading ? (
                                    <View className="flex-row justify-center">
                                        <Loading size={hp(8)} />
                                    </View>
                                ) : (
                                    <Pressable
                                        onPress={handleLogin}
                                        style={{ height: hp(6.5) }}
                                        className="bg-indigo-500 rounded-xl justify-center items-center">
                                        <Text style={{ fontSize: hp(2.7) }} className=" text-white font-bold tracking-wider">Sign In</Text>
                                    </Pressable>
                                )
                            }
                        </View>


                        <View className="flex-row justify-center">
                            <Text style={{ fontSize: hp(1.8) }} className="font-semibold text-neutral-500">Don't have an account ? </Text>
                            <Pressable onPress={() => { router.push('signUp') }}>
                                <Text style={{ fontSize: hp(1.9) }} className="font-semibold text-indigo-500">Sign Up</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </View>
        </CustomKeyboardView>
    )
}