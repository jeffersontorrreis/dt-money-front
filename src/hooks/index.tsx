import { useEffect, useState } from "react"
import { Keyboard } from "react-native";

export const useKeyboardVisible = () => {
    
    /** 
     Esse hook é utilizado para detectar quando o teclado virtual do dispositivo 
     está visível ou não. Ele utiliza o hook useState para armazenar o estado de 
     visibilidade do teclado.
     */
    const [isKeyboardVisible, setKeyboardVisible] = useState(false); 


    /** 
     E o useEffect para adicionar listeners que detectam quando o teclado é mostrado 
     ou escondido. Quando o teclado é mostrado, o setKeyboardVisible pega o estado 
     como aberto e guarda no useState. Quando o teclado é escondido, o setKeyboardVisible 
     pega o estado como fechado e guarda no useState. 
    */
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow',() => {
                setKeyboardVisible(true); 
            });
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide',() => {
                setKeyboardVisible(false); 
            });
        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);
    
    return isKeyboardVisible;
}