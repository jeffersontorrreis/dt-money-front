import { FC, PropsWithChildren, ReactNode} from "react"
import { Keyboard, KeyboardAvoidingView, TouchableWithoutFeedback, ScrollView} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface DismissKeyBoardViewProps extends PropsWithChildren {
    children: ReactNode
}

export const DismissKeyBoardView = ({ children }: DismissKeyBoardViewProps) => {
    return (
        <SafeAreaView className="flex-1 bg-background-primary">
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <KeyboardAvoidingView behavior="padding" className="flex-1">
                    <ScrollView>
                        {children}
                    </ScrollView>
                </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
        </SafeAreaView>
    )
}
//SafeAreaView: Para evitar que o conteúdo fique atrás da barra de status, isto é, onde fica aquela parte de hora, bateria e etc..
//TouchableWithoutFeedback: Para detectar toques fora dos campos de entrada e fechar o teclado.
//KeyboardAvoidingView: Para ajustar a posição dos elementos quando o teclado estiver aberto, evitando que eles fiquem escondidos atrás do teclado.
//ScrollView: Para permitir que o conteúdo seja rolável, especialmente útil quando o teclado estiver aberto e ocupar parte da tela.