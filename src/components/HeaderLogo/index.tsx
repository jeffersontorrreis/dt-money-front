import { View, Image } from "react-native"
import { useKeyboardVisible } from "../../hooks"

export const HeaderLogo = () => {

    const keyBoardVisible = useKeyboardVisible()

    if (keyBoardVisible === true) {
        return <></>
    }

    return (
        <View className="items-center justify-center w-full min-h-40">
            <Image source={require("../../assets/HeaderLogo.png")}
                className="h-[48px] w-[255px]"
                resizeMode="contain"
            />
        </View>
    )
}