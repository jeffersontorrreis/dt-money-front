import { StackNavigationProp } from '@react-navigation/stack'
import { View, Text, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'


import { PublicStackParamList } from '../../routes/PublicRoutes'

export function Register() {
    const navigation = useNavigation<StackNavigationProp<PublicStackParamList>>()

    return (
        <View className="flex-1 items-center justify-center">
            <Text>Register</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text>Go to Login</Text>
            </TouchableOpacity>
        </View>
    )
}