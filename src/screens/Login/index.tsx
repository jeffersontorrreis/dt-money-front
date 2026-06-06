import { View} from 'react-native'


import { DismissKeyBoardView } from '../../components/DismissKeyBoardView'
import { LoginForm } from './LoginForm'
import { HeaderLogo } from '../../components/HeaderLogo'

export function Login() {

    return (
        <DismissKeyBoardView>
            <View className="flex-1 w-[82%] self-center">
                <HeaderLogo />  
                <LoginForm />
            </View>
        </DismissKeyBoardView>
    )
}