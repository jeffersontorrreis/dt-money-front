import { useForm } from 'react-hook-form'
import { Text, View, Modal } from 'react-native'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoginSchema, LoginSchemaType } from '../LoginSchema'
import { useContext, useState } from 'react'

import { AppInput } from '../../../components/AppInput';
import { AppButton } from '../../../components/AppButton';
import { AuthContext } from '../../../contexts/alth.context'


export const LoginForm = () => {

    const { control, handleSubmit } = useForm<LoginSchemaType>({ resolver: zodResolver(LoginSchema) })

    const { user } = useContext(AuthContext) as { user: any }

    const onSubmit = (data: LoginSchemaType) => {
        console.log(data)
        console.log(user)
    }

    const [modalVisible, setModalVisible] = useState(false)

    const onError = () => {         
        setModalVisible(true)
    }


    return (
        <>
            <AppInput
                control={control}
                name="email"
                label="Email"
                placeholder="enter your email"
                leftIconName='mail-outline'
            />

            <AppInput
                control={control}
                name="password"
                label="Password"
                placeholder="enter your password"
                leftIconName='lock-outline'
                secureTextEntry={true}
            />

            <View className='flex-1 justify-between mt-10 mb-6 min-h-[390px]'>
                <AppButton iconName='arrow-forward' mode="fill" onPress={handleSubmit(onSubmit, onError)}>Login</AppButton>

                <View>
                    <Text className='mb-6 text-gray-300 text-base'>Ainda não tem uma conta?</Text>
                    <AppButton iconName='arrow-forward' mode="outline">Cadastre-se</AppButton>
                </View>
            </View>

            <Modal visible={modalVisible} transparent animationType="fade">
                <View className="flex-1 justify-center items-center bg-black/60">
                    <View className="bg-gray-800 p-6 rounded-xl w-[80%]">
                        <Text className="text-white text-base mb-4">Preencha todos os campos corretamente.</Text>
                        <AppButton onPress={() => setModalVisible(false)}>Fechar</AppButton>
                    </View>
                </View>
            </Modal>

        </>
    )
}

// Aplicando leftIconName='mail-outline' que foi definido la no AppInput.